/**
 * Coleta bruta de sinais de um escritório. Nada aqui pontua nada — este módulo
 * só MEDE e registra o que observou, inclusive quando a observação falhou.
 * A pontuação vive em score.mjs, para que uma mudança de régua não exija
 * recoletar os dados.
 */

import {
  BLOG_HINTS,
  BUILDER_HOSTS,
  LEGAL_AREAS,
  PRIVACY_HINTS,
  PROV_205_TRIGGERS,
  REQUEST_TIMEOUT_MS,
  USER_AGENT,
} from "./config.mjs";

/** Acentos fora, minúsculas: o casamento de termos precisa ser robusto. */
export const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Headers de um cliente HTTP bem comportado. O User-Agent continua nos
 * identificando honestamente — não falsificamos navegador para driblar
 * bloqueio —, mas mandar `accept`/`accept-language` completos evita que WAF
 * descarte a requisição só por ela parecer malformada.
 */
async function request(url, { method = "GET", attempts = 2 } = {}) {
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fetch(url, {
        method,
        redirect: "follow",
        headers: {
          "user-agent": USER_AGENT,
          accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "accept-language": "pt-BR,pt;q=0.9,en;q=0.8",
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 1_500 * attempt));
    }
  }
  throw lastError;
}

/**
 * Traduz o status HTTP em uma das três respostas possíveis — e a distinção é o
 * ponto mais delicado do estudo inteiro.
 *
 * Um 403 de WAF significa "não conseguimos medir", NÃO "o escritório não tem
 * site". Pontuar bloqueio como zero mede a política de bot do servidor e a
 * publica como maturidade digital do escritório, o que é simplesmente falso.
 */
function classifyStatus(status) {
  if (status >= 200 && status < 400) return { site_responde: true, motivo_nao_medido: null };
  if (status === 404 || status === 410) return { site_responde: false, motivo_nao_medido: null };
  if (status === 401 || status === 403 || status === 429) {
    return { site_responde: null, motivo_nao_medido: `bloqueado_http_${status}` };
  }
  return { site_responde: null, motivo_nao_medido: `indisponivel_http_${status}` };
}

/* ------------------------------------------------------------------ robots */

/**
 * Parser mínimo de robots.txt: junta o grupo do nosso user-agent com o grupo
 * "*" e devolve as regras de prefixo. Não implementa wildcards internos nem
 * `$` — na dúvida sobre uma regra exótica, tratamos como proibido.
 */
export async function fetchRobots(origin) {
  try {
    const res = await request(new URL("/robots.txt", origin).toString());
    if (!res.ok) return { rules: [], fetched: false };
    const body = await res.text();

    const rules = [];
    let active = false;

    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.split("#")[0].trim();
      if (!line) continue;
      const [rawField, ...rest] = line.split(":");
      const field = rawField.trim().toLowerCase();
      const value = rest.join(":").trim();

      if (field === "user-agent") {
        const ua = value.toLowerCase();
        active = ua === "*" || USER_AGENT.toLowerCase().startsWith(ua.split("/")[0]);
      } else if (active && (field === "disallow" || field === "allow")) {
        if (value) rules.push({ type: field, path: value });
      }
    }
    return { rules, fetched: true };
  } catch {
    // robots.txt inacessível não é proibição: seguimos, mas registramos.
    return { rules: [], fetched: false };
  }
}

export function isAllowed(robots, pathname) {
  let verdict = true;
  let longest = -1;

  for (const rule of robots.rules) {
    if (!pathname.startsWith(rule.path)) continue;
    // Regra mais específica (prefixo mais longo) vence, como manda o padrão.
    if (rule.path.length > longest) {
      longest = rule.path.length;
      verdict = rule.type === "allow";
    }
  }
  return verdict;
}

/* ------------------------------------------------------- sinais da página */

const hostMatches = (host, needle) => host === needle || host.endsWith(`.${needle}`);

function findTriggers(plainText) {
  const hits = [];
  for (const trigger of PROV_205_TRIGGERS) {
    const index = plainText.indexOf(normalize(trigger));
    if (index === -1) continue;
    hits.push({
      termo: trigger,
      // Trecho ao redor para conferência humana. Sem isso o número vira fé.
      trecho: plainText.slice(Math.max(0, index - 60), index + 80).trim(),
    });
  }
  return hits;
}

function findAreas(plainText) {
  return Object.entries(LEGAL_AREAS)
    .filter(([, terms]) => terms.some((term) => plainText.includes(normalize(term))))
    .map(([area]) => area);
}

/**
 * Busca a home e extrai os sinais observáveis no HTML. Retorna `erro` em vez de
 * lançar: um site fora do ar é um dado do estudo, não uma falha da coleta.
 */
export async function collectSiteSignals(inputUrl) {
  const started = Date.now();
  const base = { url_entrada: inputUrl, coletado_em: new Date().toISOString() };

  let target;
  try {
    target = new URL(inputUrl.startsWith("http") ? inputUrl : `https://${inputUrl}`);
  } catch {
    return { ...base, erro: "url_invalida", site_responde: false };
  }

  const robots = await fetchRobots(target.origin);
  if (!isAllowed(robots, target.pathname || "/")) {
    return { ...base, erro: "bloqueado_por_robots", site_responde: null, robots_encontrado: robots.fetched };
  }

  let res;
  try {
    res = await request(target.toString());
  } catch (error) {
    const code = error?.cause?.code ?? error?.code;
    // DNS que não resolve é evidência real de ausência de site. Timeout e falha
    // de conexão, não: podem ser do lado de cá, e viram "não medido".
    if (code === "ENOTFOUND") {
      return { ...base, erro: "dns_nao_resolve", site_responde: false, robots_encontrado: robots.fetched };
    }
    return {
      ...base,
      erro: error?.name === "TimeoutError" ? "timeout" : "falha_de_rede",
      site_responde: null,
      motivo_nao_medido: code ?? "falha_de_rede",
      robots_encontrado: robots.fetched,
    };
  }

  const classification = classifyStatus(res.status);
  if (classification.site_responde !== true) {
    return {
      ...base,
      erro: classification.motivo_nao_medido ?? "pagina_inexistente",
      status_http: res.status,
      url_final: res.url || target.toString(),
      robots_encontrado: robots.fetched,
      ...classification,
    };
  }

  const html = await res.text().catch(() => "");
  const finalUrl = new URL(res.url || target.toString());
  const host = finalUrl.hostname.replace(/^www\./, "");
  const plainText = normalize(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
  const hrefs = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1].toLowerCase());

  return {
    ...base,
    erro: null,
    robots_encontrado: robots.fetched,
    site_responde: true,
    motivo_nao_medido: null,
    status_http: res.status,
    url_final: finalUrl.toString(),
    tempo_resposta_ms: Date.now() - started,

    // Presença
    https: finalUrl.protocol === "https:",
    dominio_proprio: !BUILDER_HOSTS.some((builder) => hostMatches(host, builder)),
    host_final: host,

    // Experiência (o resto vem do PageSpeed)
    viewport_meta: /<meta[^>]+name=["']viewport["']/i.test(html),

    // Conteúdo
    tem_blog: BLOG_HINTS.some((hint) => hrefs.some((href) => href.includes(normalize(hint)))),
    areas_citadas: findAreas(plainText),

    // Confiança
    oab_visivel: /\boab\b[\s/:-]*[a-z]{0,2}[\s.:-]*\d/i.test(plainText),
    politica_privacidade: PRIVACY_HINTS.some((hint) =>
      hrefs.some((href) => href.includes(normalize(hint))) || plainText.includes(normalize(hint)),
    ),
    gatilhos_205: findTriggers(plainText),
  };
}

/* ----------------------------------------------------------- PageSpeed API */

const PSI_ENDPOINT = "https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed";

/**
 * Roda o PageSpeed Insights. A API é lenta (10–40s por URL) e tem cota: em 429
 * ou 5xx espera e tenta de novo, com backoff.
 */
export async function collectPageSpeed(url, apiKey, { strategy = "mobile", attempts = 3 } = {}) {
  const endpoint = new URL(PSI_ENDPOINT);
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", strategy);
  endpoint.searchParams.set("category", "performance");
  endpoint.searchParams.set("key", apiKey);

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    let res;
    try {
      res = await fetch(endpoint, { signal: AbortSignal.timeout(90_000) });
    } catch (error) {
      if (attempt === attempts) return { psi_erro: error?.name === "TimeoutError" ? "timeout" : "falha_de_rede" };
      await new Promise((resolve) => setTimeout(resolve, 2_000 * attempt));
      continue;
    }

    if (res.status === 429 || res.status >= 500) {
      if (attempt === attempts) return { psi_erro: `http_${res.status}` };
      await new Promise((resolve) => setTimeout(resolve, 5_000 * attempt));
      continue;
    }

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.lighthouseResult) {
      return { psi_erro: data?.error?.status ? String(data.error.status) : `http_${res.status}` };
    }

    const audits = data.lighthouseResult.audits ?? {};
    const numeric = (id) => audits[id]?.numericValue ?? null;

    return {
      psi_erro: null,
      psi_estrategia: strategy,
      performance_score: data.lighthouseResult.categories?.performance?.score ?? null,
      lcp_ms: numeric("largest-contentful-paint"),
      cls: numeric("cumulative-layout-shift"),
      tbt_ms: numeric("total-blocking-time"),
      // Dado de campo (CrUX) quando existe: é usuário real, não simulação.
      crux_categoria: data.loadingExperience?.overall_category ?? null,
    };
  }
  return { psi_erro: "esgotou_tentativas" };
}
