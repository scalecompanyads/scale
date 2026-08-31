#!/usr/bin/env node
/**
 * Monta a amostra do estudo via Places API e grava o CSV que alimenta o run.mjs.
 *
 *   node scripts/imd/sample.mjs --limit-cities 2 --areas previdenciario
 *   node scripts/imd/sample.mjs                     # 27 capitais × 7 áreas
 *
 * Consome 1 chamada Places por célula (cidade × área) e **nunca ultrapassa o
 * free tier**: o consumo é contado em disco, por mês, e a coleta para ao bater
 * no teto, salvando o que já obteve. Rodar de novo retoma de onde parou.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

import { createPersistentBudget } from "./budget.mjs";
import { PLACES_FREE_TIER_MONTHLY } from "./config.mjs";
import { ALL_AREAS, buildSample } from "./places.mjs";

const ROOT = import.meta.dirname;
const PROJECT_ROOT = path.resolve(ROOT, "../..");
const USAGE_FILE = path.join(ROOT, "data", "places-usage.json");
const CELLS_FILE = path.join(ROOT, "data", "places-celulas.json");

function parseArgs(argv) {
  const args = {
    cities: path.join(ROOT, "samples", "cidades.csv"),
    out: path.join(ROOT, "samples", "amostra.csv"),
    areas: ALL_AREAS,
    maxCalls: null,
    pages: 1,
    limitCities: Infinity,
    restart: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    const value = argv[i + 1];
    if (flag === "--cities") { args.cities = path.resolve(value); i += 1; }
    else if (flag === "--out") { args.out = path.resolve(value); i += 1; }
    else if (flag === "--areas") { args.areas = value.split(",").map((a) => a.trim()); i += 1; }
    else if (flag === "--max-calls") { args.maxCalls = Number(value); i += 1; }
    else if (flag === "--pages") { args.pages = Number(value); i += 1; }
    else if (flag === "--limit-cities") { args.limitCities = Number(value); i += 1; }
    else if (flag === "--restart") { args.restart = true; }
  }
  return args;
}

/* -------------------------------------------------------------------- csv */

function parseCsv(text) {
  const [header, ...lines] = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  if (!header) return [];
  const keys = header.split(",").map((k) => k.trim());
  return lines.map((line) => {
    // Campos podem conter vírgula entre aspas (nome de escritório, endereço).
    const cells = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g) ?? [];
    return Object.fromEntries(
      keys.map((key, index) => {
        const raw = (cells[index] ?? "").replace(/,$/, "").trim();
        return [key, raw.startsWith('"') ? raw.slice(1, -1).replace(/""/g, '"') : raw];
      }),
    );
  });
}

const csvEscape = (value) => {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

const COLUMNS = [
  "nome", "uf", "cidade", "area", "url", "endereco",
  "gbp_encontrado", "avaliacoes_qtd", "nota_media",
];

const readJson = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
};

function readCities(file) {
  return parseCsv(fs.readFileSync(file, "utf8")).filter((row) => row.cidade);
}

const hostOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, "").toLowerCase(); } catch { return null; }
};

function readApiKey() {
  if (process.env.PLACES_API_KEY) return process.env.PLACES_API_KEY;
  const envPath = path.join(PROJECT_ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return null;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*PLACES_API_KEY\s*=\s*(.*)$/);
    if (match) return match[1].trim().replace(/^["']|["']$/g, "");
  }
  return null;
}

/* ------------------------------------------------------------------- main */

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const apiKey = readApiKey();

  if (!apiKey) {
    console.error("PLACES_API_KEY não encontrada (nem no ambiente, nem no .env.local).");
    process.exit(1);
  }

  const budget = createPersistentBudget({
    file: USAGE_FILE,
    limit: args.maxCalls,
    freeTier: PLACES_FREE_TIER_MONTHLY,
  });

  const feitas = args.restart ? new Set() : new Set(readJson(CELLS_FILE, []));
  const cities = readCities(args.cities).slice(0, args.limitCities);

  // Só as células que ainda faltam entram no plano desta execução.
  const pendentes = [];
  for (const city of cities) {
    for (const area of args.areas) {
      if (!feitas.has(`${city.cidade}|${city.uf}|${area}`)) pendentes.push({ city, area });
    }
  }

  console.error(`Free tier Places: ${budget.used}/${budget.limit} usadas em ${budget.month} — restam ${budget.remaining}`);
  console.error(`Células pendentes: ${pendentes.length} (${feitas.size} já coletadas)`);

  if (pendentes.length === 0) {
    console.error("\nNada a fazer: todas as células já foram coletadas. Use --restart para recomeçar.");
    return;
  }
  if (budget.remaining === 0) {
    const noFreeTier = budget.limit >= budget.freeTier;
    console.error(
      `\nBloqueado: ${budget.used}/${budget.limit} chamadas usadas em ${budget.month}` +
        (noFreeTier ? ` — free tier esgotado.` : ` (teto desta execução; free tier é ${budget.freeTier}).`),
    );
    console.error(
      noFreeTier
        ? "O balde reseta no dia 1º do mês que vem. Nada foi chamado."
        : "Suba --max-calls para continuar dentro do free tier. Nada foi chamado.",
    );
    process.exit(1);
  }

  const alcance = Math.min(pendentes.length * args.pages, budget.remaining);
  console.error(`Esta execução vai até ${alcance} chamada(s) e para no teto.\n`);

  // Reagrupa as pendências por cidade para reaproveitar buildSample.
  const porCidade = new Map();
  for (const { city, area } of pendentes) {
    const key = `${city.cidade}|${city.uf}`;
    if (!porCidade.has(key)) porCidade.set(key, { city, areas: [] });
    porCidade.get(key).areas.push(area);
  }

  const comSite = [];
  const semSite = [];
  const novasCelulas = [];
  let esgotado = null;

  for (const { city, areas } of porCidade.values()) {
    if (esgotado) break;
    const resultado = await buildSample([city], areas, apiKey, {
      budget,
      pages: args.pages,
      onProgress: ({ city: c, area, encontrados, usadas, esgotado: parou }) => {
        // Célula cortada pelo teto não foi coletada — não anunciar "0 resultados",
        // que se confundiria com "não achamos ninguém".
        if (parou) return;
        console.error(`  ${String(usadas).padStart(4)}/${budget.limit}  ${c.cidade}/${c.uf} · ${area} — ${encontrados} resultado(s)`);
      },
    });
    comSite.push(...resultado.comSite);
    semSite.push(...resultado.semSite);
    novasCelulas.push(...resultado.celulasCompletas);
    esgotado = resultado.esgotado;
  }

  /* --------------------------------------------------- salvar o acumulado */

  // Mescla com o que já existia: uma execução parcial não pode descartar a
  // coleta anterior, que já custou free tier.
  const anteriores = fs.existsSync(args.out) ? parseCsv(fs.readFileSync(args.out, "utf8")) : [];
  const byHost = new Map();
  for (const row of [...anteriores, ...comSite]) {
    const host = hostOf(row.url);
    if (!host) continue;
    const existing = byHost.get(host);
    if (existing) {
      for (const area of String(row.area).split("|")) {
        if (area && !existing.area.split("|").includes(area)) existing.area += `|${area}`;
      }
      continue;
    }
    byHost.set(host, { ...row });
  }

  fs.mkdirSync(path.dirname(args.out), { recursive: true });
  fs.writeFileSync(
    args.out,
    [COLUMNS.join(","), ...[...byHost.values()].map((row) => COLUMNS.map((c) => csvEscape(row[c])).join(","))].join("\n") + "\n",
    "utf8",
  );

  fs.mkdirSync(path.dirname(CELLS_FILE), { recursive: true });
  fs.writeFileSync(
    CELLS_FILE,
    JSON.stringify([...feitas, ...novasCelulas.map((c) => `${c.cidade}|${c.uf}|${c.area}`)], null, 2),
    "utf8",
  );

  console.error(`\nChamadas no mês: ${budget.used}/${budget.limit}`);
  console.error(`Escritórios únicos com site: ${byHost.size}  →  ${path.relative(PROJECT_ROOT, args.out)}`);
  console.error(`Sem site no Google nesta rodada: ${semSite.length} (presença = 0; não entram no crawl)`);

  if (esgotado) {
    const restantes = pendentes.length - novasCelulas.length;
    console.error(`\n⚠ PARADO NO TETO DO FREE TIER (${esgotado.limit} chamadas em ${esgotado.month}).`);
    console.error(`  ${restantes} célula(s) ainda pendente(s). O parcial foi salvo.`);
    console.error("  O balde reseta no dia 1º; rode o mesmo comando e ele retoma de onde parou.");
  } else {
    console.error(`\nAmostragem completa. Próximo passo:`);
    console.error(`  node scripts/imd/run.mjs --input ${path.relative(PROJECT_ROOT, args.out)}`);
  }
}

main().catch((error) => {
  console.error(String(error?.message ?? error));
  process.exit(1);
});
