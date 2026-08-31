/**
 * Amostragem via Places API (New) — monta a lista de escritórios do estudo e,
 * de quebra, colhe o pilar Descoberta local.
 *
 * REGRA DE CUSTO, e ela é o motivo deste arquivo existir: **uma única
 * Text Search por célula (cidade × área)**, com o fieldMask já pedindo
 * `websiteUri`, `rating` e `userRatingCount`. Esses campos são do tier
 * Enterprise, cujo free tier é 1.000 chamadas/mês.
 *
 * Nunca chamar Place Details por escritório: seriam ~3.000 chamadas Enterprise
 * (3× o free tier, ~US$ 105) para obter exatamente os mesmos campos que a busca
 * já devolveu. Ver scripts/imd/README.md.
 */

import { BudgetExhausted } from "./budget.mjs";
import { LEGAL_AREAS } from "./config.mjs";

const SEARCH_ENDPOINT = "https://places.googleapis.com/v1/places:searchText";

/** Só os campos que usamos. Pedir mais reprecifica a chamada para cima. */
const FIELD_MASK = [
  "places.displayName",
  "places.formattedAddress",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "nextPageToken",
].join(",");

/** Termo de busca por área, na linguagem de quem procura advogado. */
export const AREA_QUERIES = {
  criminal: "advogado criminalista",
  previdenciario: "advogado previdenciário",
  trabalhista: "advogado trabalhista",
  familia: "advogado de família e divórcio",
  empresarial: "advogado empresarial",
  tributario: "advogado tributarista",
  imobiliario: "advogado imobiliário",
};

async function searchText(textQuery, apiKey, { pageToken = null } = {}) {
  const body = {
    textQuery,
    languageCode: "pt-BR",
    regionCode: "BR",
    pageSize: 20,
  };
  if (pageToken) body.pageToken = pageToken;

  const res = await fetch(SEARCH_ENDPOINT, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": apiKey,
      "x-goog-fieldmask": FIELD_MASK,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.error?.message ?? `http_${res.status}`;
    throw new Error(`Places falhou (${res.status}): ${String(detail).slice(0, 200)}`);
  }
  return { places: data?.places ?? [], nextPageToken: data?.nextPageToken ?? null };
}

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
};

/**
 * Percorre as células (cidade × área) e devolve os escritórios encontrados,
 * deduplicados por domínio. Um mesmo escritório que apareça em duas áreas é
 * contado uma vez, com as áreas acumuladas — senão ele pesaria o dobro no
 * índice nacional.
 */
export async function buildSample(cities, areas, apiKey, { budget, pages = 1, onProgress } = {}) {
  const byHost = new Map();
  const semSite = [];
  const celulasCompletas = [];
  let esgotado = null;

  for (const city of cities) {
    for (const area of areas) {
      if (esgotado) break;

      const query = `${AREA_QUERIES[area] ?? area} em ${city.cidade} ${city.uf}`;
      let pageToken = null;
      let encontrados = 0;

      for (let page = 0; page < pages; page += 1) {
        // O teto é checado ANTES da chamada. Ao bater no limite, encerramos a
        // coleta e devolvemos o parcial: perder o que já foi coletado seria
        // gastar free tier duas vezes pela mesma informação.
        try {
          budget?.consume();
        } catch (error) {
          if (error instanceof BudgetExhausted) { esgotado = error; break; }
          throw error;
        }

        const { places, nextPageToken } = await searchText(query, apiKey, { pageToken });
        encontrados += places.length;

        for (const place of places) {
          const record = {
            nome: place.displayName?.text ?? "",
            uf: city.uf,
            cidade: city.cidade,
            area,
            url: place.websiteUri ?? "",
            endereco: place.formattedAddress ?? "",
            // Pilar Descoberta: veio da busca, não do crawler.
            gbp_encontrado: true,
            avaliacoes_qtd: place.userRatingCount ?? 0,
            nota_media: place.rating ?? null,
          };

          const host = hostOf(record.url);
          if (!host) {
            // Sem site: é observação válida do estudo (presença = 0), mas não
            // há o que crawlear. Fica separado para não sujar a dedupe.
            semSite.push(record);
            continue;
          }

          const existing = byHost.get(host);
          if (existing) {
            if (!existing.area.includes(area)) existing.area += `|${area}`;
            continue;
          }
          byHost.set(host, record);
        }

        if (!nextPageToken) break;
        pageToken = nextPageToken;
      }

      if (!esgotado) {
        // Só marcamos a célula como concluída se ela não foi cortada no meio —
        // é isso que permite retomar no mês seguinte sem repetir nem pular.
        celulasCompletas.push({ cidade: city.cidade, uf: city.uf, area });
      }
      onProgress?.({ city, area, encontrados, usadas: budget?.used ?? null, esgotado: Boolean(esgotado) });
    }
    if (esgotado) break;
  }

  return { comSite: [...byHost.values()], semSite, celulasCompletas, esgotado };
}

export const ALL_AREAS = Object.keys(LEGAL_AREAS);
