#!/usr/bin/env node
/**
 * Orquestrador da coleta do Índice de Maturidade Digital.
 *
 *   node scripts/imd/run.mjs --input scripts/imd/samples/piloto.csv --limit 50
 *
 * Flags:
 *   --input <csv>        lista de escritórios (default: samples/piloto.csv)
 *   --out <dir>          diretório de saída (default: scripts/imd/data)
 *   --concurrency <n>    requisições simultâneas (default: 3)
 *   --limit <n>          processa só as N primeiras linhas
 *   --skip-psi           pula o PageSpeed (coleta rápida, sem pilar Experiência)
 *   --strategy <s>       mobile | desktop (default: mobile)
 *
 * Escreve três arquivos por execução: .jsonl (registro completo, é o dado
 * bruto que sustenta o estudo), .csv (achatado, para análise) e -resumo.json.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

import { METHODOLOGY_VERSION } from "./config.mjs";
import { collectPageSpeed, collectSiteSignals } from "./collect.mjs";
import { aggregate, scoreRecord } from "./score.mjs";

const ROOT = import.meta.dirname;
const PROJECT_ROOT = path.resolve(ROOT, "../..");

/* ------------------------------------------------------------------- args */

function parseArgs(argv) {
  const args = {
    input: path.join(ROOT, "samples", "piloto.csv"),
    out: path.join(ROOT, "data"),
    concurrency: 3,
    limit: Infinity,
    skipPsi: false,
    strategy: "mobile",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    const value = argv[i + 1];
    if (flag === "--input") { args.input = path.resolve(value); i += 1; }
    else if (flag === "--out") { args.out = path.resolve(value); i += 1; }
    else if (flag === "--concurrency") { args.concurrency = Number(value); i += 1; }
    else if (flag === "--limit") { args.limit = Number(value); i += 1; }
    else if (flag === "--strategy") { args.strategy = value; i += 1; }
    else if (flag === "--skip-psi") { args.skipPsi = true; }
  }
  return args;
}

/* -------------------------------------------------------------------- csv */

/** Parser de CSV com suporte a aspas e vírgula dentro de campo. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];

    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 1; }
        else quoted = false;
      } else field += char;
      continue;
    }

    if (char === '"') quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (char !== "\r") field += char;
  }
  if (field || row.length) { row.push(field); rows.push(row); }

  const [header, ...body] = rows.filter((r) => r.some((c) => c.trim() !== ""));
  if (!header) return [];
  const keys = header.map((h) => h.trim());
  return body.map((cells) =>
    Object.fromEntries(keys.map((key, index) => [key, (cells[index] ?? "").trim()])),
  );
}

const csvEscape = (value) => {
  const text = Array.isArray(value) ? value.join("|") : value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/* -------------------------------------------------------------------- env */

/** Lê PAGESPEED_API_KEY do ambiente ou do .env.local, sem dependência externa. */
function readApiKey() {
  if (process.env.PAGESPEED_API_KEY) return process.env.PAGESPEED_API_KEY;

  const envPath = path.join(PROJECT_ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return null;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*PAGESPEED_API_KEY\s*=\s*(.*)$/);
    if (match) return match[1].trim().replace(/^["']|["']$/g, "");
  }
  return null;
}

/* ------------------------------------------------------------------- pool */

/** Executa `worker` sobre `items` com no máximo `size` tarefas simultâneas. */
async function pool(items, size, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  const runners = Array.from({ length: Math.max(1, Math.min(size, items.length)) }, async () => {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  });

  await Promise.all(runners);
  return results;
}

/* ------------------------------------------------------------------- main */

const CSV_COLUMNS = [
  "nome", "uf", "cidade", "area", "url_entrada", "url_final", "erro", "motivo_nao_medido",
  "site_responde", "https", "dominio_proprio", "viewport_meta",
  "gbp_encontrado", "avaliacoes_qtd", "nota_media",
  "tem_blog", "areas_citadas", "oab_visivel", "politica_privacidade", "gatilhos_205_qtd",
  "performance_score", "lcp_ms", "cls", "tbt_ms", "crux_categoria",
  "presenca", "experiencia", "descoberta", "conteudo", "confianca",
  "cobertura", "indice", "indice_suprimido", "metodologia", "coletado_em",
];

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(args.input)) {
    console.error(`Arquivo de entrada não encontrado: ${args.input}`);
    process.exit(1);
  }

  const apiKey = args.skipPsi ? null : readApiKey();
  if (!args.skipPsi && !apiKey) {
    console.error("PAGESPEED_API_KEY não encontrada (nem no ambiente, nem no .env.local).");
    console.error("Rode com --skip-psi para coletar sem o pilar Experiência.");
    process.exit(1);
  }

  const rows = parseCsv(fs.readFileSync(args.input, "utf8"))
    .filter((row) => row.url)
    .slice(0, args.limit);

  if (rows.length === 0) {
    console.error("Nenhuma linha com coluna `url` preenchida no arquivo de entrada.");
    process.exit(1);
  }

  console.error(`IMD ${METHODOLOGY_VERSION} — ${rows.length} escritório(s), concorrência ${args.concurrency}${args.skipPsi ? ", sem PageSpeed" : ""}`);

  let done = 0;
  const records = await pool(rows, args.concurrency, async (row) => {
    const signals = await collectSiteSignals(row.url);

    // Só gastamos cota de PSI onde o site respondeu: medir página morta é
    // desperdício, e o pilar Experiência fica null de qualquer forma.
    const psi = !args.skipPsi && signals.site_responde
      ? await collectPageSpeed(signals.url_final ?? row.url, apiKey, { strategy: args.strategy })
      : { psi_erro: args.skipPsi ? "pulado" : "site_nao_respondeu" };

    const merged = {
      nome: row.nome ?? "",
      uf: row.uf ?? "",
      cidade: row.cidade ?? "",
      area: row.area ?? "",
      metodologia: METHODOLOGY_VERSION,
      // Pilar Descoberta vem da amostragem (sample.mjs), não do crawler. Campo
      // ausente no CSV vira null — "não medido" —, nunca zero.
      gbp_encontrado: row.gbp_encontrado ? row.gbp_encontrado === "true" : null,
      avaliacoes_qtd: row.avaliacoes_qtd === "" || row.avaliacoes_qtd == null ? null : Number(row.avaliacoes_qtd),
      nota_media: row.nota_media === "" || row.nota_media == null ? null : Number(row.nota_media),
      ...signals,
      ...psi,
    };
    const scored = { ...merged, ...scoreRecord(merged) };

    done += 1;
    const label = scored.erro ?? (scored.indice == null ? "sem índice" : `índice ${scored.indice}`);
    console.error(`  [${String(done).padStart(3)}/${rows.length}] ${row.url} — ${label}`);
    return scored;
  });

  /* ------------------------------------------------------------- saída */

  fs.mkdirSync(args.out, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const base = path.join(args.out, `${stamp}-imd`);

  fs.writeFileSync(`${base}.jsonl`, records.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf8");

  const csv = [
    CSV_COLUMNS.join(","),
    ...records.map((record) =>
      CSV_COLUMNS.map((column) => {
        if (column === "gatilhos_205_qtd") return csvEscape(record.gatilhos_205?.length ?? "");
        if (column in record) return csvEscape(record[column]);
        return csvEscape(record.pilares?.[column]);
      }).join(","),
    ),
  ].join("\n");
  fs.writeFileSync(`${base}.csv`, csv + "\n", "utf8");

  const indices = records.map((r) => r.indice);
  const resumo = {
    metodologia: METHODOLOGY_VERSION,
    executado_em: new Date().toISOString(),
    entrada: path.relative(PROJECT_ROOT, args.input),
    coletados: records.length,
    responderam: records.filter((r) => r.site_responde === true).length,
    sem_site: records.filter((r) => r.site_responde === false).length,
    // Bloqueio de WAF, timeout, robots: entram como "não medido" e ficam fora
    // do índice. Se esta fatia for grande, o recorte não é publicável.
    nao_medidos: records.filter((r) => r.site_responde == null).length,
    motivos_nao_medido: Object.entries(
      records
        .filter((r) => r.site_responde == null)
        .reduce((acc, r) => {
          const key = r.motivo_nao_medido ?? r.erro ?? "desconhecido";
          acc[key] = (acc[key] ?? 0) + 1;
          return acc;
        }, {}),
    ).sort((a, b) => b[1] - a[1]),
    // Amostra de piloto é menor que o limiar de publicação de propósito: o
    // resumo existe para conferir o método, não para virar manchete.
    indice: aggregate(indices),
    pilares: Object.fromEntries(
      ["presenca", "experiencia", "descoberta", "conteudo", "confianca"].map((pilar) => [
        pilar,
        aggregate(records.map((r) => r.pilares?.[pilar])),
      ]),
    ),
    gatilhos_205_para_conferencia: records
      .filter((r) => (r.gatilhos_205?.length ?? 0) > 0)
      .map((r) => ({ url: r.url_final ?? r.url_entrada, achados: r.gatilhos_205 })),
  };
  fs.writeFileSync(`${base}-resumo.json`, JSON.stringify(resumo, null, 2), "utf8");

  console.error(`\nEscrito em ${path.relative(PROJECT_ROOT, base)}.{jsonl,csv,-resumo.json}`);
  if (resumo.indice.suprimido) {
    console.error(`Índice agregado suprimido: ${resumo.indice.motivo} (n=${resumo.indice.n}). Esperado no piloto.`);
  } else {
    console.error(`Índice mediano: ${resumo.indice.mediana} (P25 ${resumo.indice.p25} / P75 ${resumo.indice.p75}, n=${resumo.indice.n})`);
  }
  if (resumo.gatilhos_205_para_conferencia.length > 0) {
    console.error(`${resumo.gatilhos_205_para_conferencia.length} site(s) com indício de Provimento 205 — CONFERIR MANUALMENTE antes de publicar.`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
