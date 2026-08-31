/**
 * Pontuação do Índice de Maturidade Digital.
 *
 * Regra que atravessa o arquivo inteiro: pilar não coletado vale `null`, nunca
 * zero. Zero afirma "o escritório foi mal"; null diz "não medimos" — e a
 * diferença entre as duas coisas é a diferença entre um dado e uma mentira.
 */

import { LCP_GOOD_MS, LCP_POOR_MS, MIN_COVERAGE, PILLAR_WEIGHTS } from "./config.mjs";

const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const points = (condition, weight) => (condition ? weight : 0);

/** Interpola entre "bom" e "ruim" usando os cortes do Core Web Vitals. */
function lcpPoints(lcpMs, weight) {
  if (lcpMs == null) return 0;
  if (lcpMs <= LCP_GOOD_MS) return weight;
  if (lcpMs >= LCP_POOR_MS) return 0;
  return weight * (1 - (lcpMs - LCP_GOOD_MS) / (LCP_POOR_MS - LCP_GOOD_MS));
}

function scorePresenca(record) {
  if (record.site_responde == null) return null;
  if (!record.site_responde) return 0;
  return clamp(
    points(true, 40) +
      points(record.https, 25) +
      points(record.dominio_proprio, 35),
  );
}

function scoreExperiencia(record) {
  if (record.psi_erro || record.performance_score == null) return null;
  return clamp(
    record.performance_score * 60 +
      lcpPoints(record.lcp_ms, 30) +
      points(record.viewport_meta, 10),
  );
}

function scoreDescoberta(record) {
  // Vem da amostragem via Places. Sem ela o pilar fica fora do índice.
  if (record.gbp_encontrado == null) return null;
  if (!record.gbp_encontrado) return 0;

  const avaliacoes = record.avaliacoes_qtd ?? 0;
  const nota = record.nota_media;

  // Volume em escala logarítmica: a distância entre 0 e 20 avaliações informa
  // muito mais do que entre 100 e 150. Satura perto de 100.
  const volume = Math.min(Math.log10(1 + avaliacoes) / Math.log10(101), 1) * 45;

  // A NOTA quase não discrimina neste mercado: na validação da API, todos os
  // escritórios retornados tinham 4,9 ou 5,0. Uma métrica que é constante não
  // mede nada, então ela pesa pouco e só separa quem está claramente abaixo.
  const reputacao =
    nota == null ? 0 : nota >= 4.5 ? 15 : nota >= 4 ? 10 : nota >= 3 ? 5 : 0;

  return clamp(40 + volume + reputacao);
}

function scoreConteudo(record) {
  if (record.site_responde !== true) return null;
  const areas = record.areas_citadas?.length ?? 0;
  return clamp(points(record.tem_blog, 50) + (Math.min(areas, 3) / 3) * 50);
}

function scoreConfianca(record) {
  if (record.site_responde !== true) return null;
  const semGatilhos = (record.gatilhos_205?.length ?? 0) === 0;
  return clamp(
    points(record.oab_visivel, 40) +
      points(record.politica_privacidade, 30) +
      points(semGatilhos, 30),
  );
}

const PILLAR_SCORERS = {
  presenca: scorePresenca,
  experiencia: scoreExperiencia,
  descoberta: scoreDescoberta,
  conteudo: scoreConteudo,
  confianca: scoreConfianca,
};

/**
 * Calcula os pilares e o índice. Os pesos são renormalizados sobre os pilares
 * efetivamente medidos, e `cobertura` diz que fração do peso total entrou na
 * conta — um índice com cobertura 0.8 não é comparável a um com cobertura 1.0,
 * e a publicação precisa dizer isso em vez de fingir que são a mesma nota.
 */
export function scoreRecord(record) {
  const pilares = {};
  let somaPonderada = 0;
  let pesoDisponivel = 0;

  for (const [nome, scorer] of Object.entries(PILLAR_SCORERS)) {
    const nota = scorer(record);
    pilares[nome] = nota == null ? null : Math.round(nota * 10) / 10;
    if (nota == null) continue;
    somaPonderada += nota * PILLAR_WEIGHTS[nome];
    pesoDisponivel += PILLAR_WEIGHTS[nome];
  }

  const pesoTotal = Object.values(PILLAR_WEIGHTS).reduce((a, b) => a + b, 0);
  const cobertura = Math.round((pesoDisponivel / pesoTotal) * 100) / 100;

  // Medimos pouco demais para dar nota. Um site fora do ar do qual só se sabe a
  // reputação no Google tiraria 100 — nota máxima por ausência de medição.
  if (cobertura < MIN_COVERAGE) {
    return { pilares, cobertura, indice: null, indice_suprimido: "cobertura_insuficiente" };
  }

  return {
    pilares,
    cobertura,
    indice: Math.round((somaPonderada / pesoDisponivel) * 10) / 10,
    indice_suprimido: null,
  };
}

/**
 * Estatísticas de um recorte. Devolve mediana e quartis — nunca média isolada,
 * que um outlier destrói — e recusa recorte com menos de 30 observações, o
 * limiar de supressão do estudo.
 */
export function aggregate(values, { minCell = 30 } = {}) {
  const clean = values.filter((v) => typeof v === "number" && Number.isFinite(v)).sort((a, b) => a - b);
  if (clean.length < minCell) {
    return { n: clean.length, suprimido: true, motivo: `n < ${minCell}` };
  }

  const quantile = (q) => {
    const pos = (clean.length - 1) * q;
    const base = Math.floor(pos);
    const rest = pos - base;
    const next = clean[base + 1];
    return next === undefined ? clean[base] : clean[base] + rest * (next - clean[base]);
  };

  const round = (n) => Math.round(n * 10) / 10;

  return {
    n: clean.length,
    suprimido: false,
    mediana: round(quantile(0.5)),
    p25: round(quantile(0.25)),
    p75: round(quantile(0.75)),
    min: round(clean[0]),
    max: round(clean[clean.length - 1]),
  };
}
