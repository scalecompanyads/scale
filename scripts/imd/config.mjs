/**
 * Índice de Maturidade Digital da Advocacia — parâmetros da metodologia.
 *
 * TUDO neste arquivo é congelado entre edições. O valor do índice está na
 * comparação ano a ano; mudar peso, limiar ou lista de termos depois de ver o
 * resultado invalida a série. Se algo precisar mudar, suba a versão e publique
 * as duas notas (método antigo e novo) no ano de transição.
 */

export const METHODOLOGY_VERSION = "imd-2026.1";

/** Identificação honesta do crawler, com contato para quem quiser reclamar. */
export const USER_AGENT =
  "ScaleCompanyIMD/1.0 (+https://www.scalecompany.com.br; contato@scalecompany.com.br)";

export const REQUEST_TIMEOUT_MS = 20_000;

/** Pesos dos pilares. Somam 100. */
export const PILLAR_WEIGHTS = {
  presenca: 20,
  experiencia: 30,
  descoberta: 20,
  conteudo: 15,
  confianca: 15,
};

/** As 7 áreas de src/data/legalSeo.ts, com os termos que as identificam. */
export const LEGAL_AREAS = {
  criminal: ["criminal", "penal", "júri", "juri"],
  previdenciario: ["previdenciário", "previdenciario", "inss", "aposentadoria", "bpc", "loas"],
  trabalhista: ["trabalhista", "trabalho", "rescisão", "rescisao", "clt"],
  familia: ["família", "familia", "divórcio", "divorcio", "guarda", "pensão", "pensao", "sucessõe", "inventário", "inventario"],
  empresarial: ["empresarial", "societário", "societario", "contratos", "recuperação judicial", "recuperacao judicial"],
  tributario: ["tributário", "tributario", "fiscal", "imposto", "execução fiscal", "execucao fiscal"],
  imobiliario: ["imobiliário", "imobiliario", "usucapião", "usucapiao", "locação", "locacao", "condomínio", "condominio"],
};

/**
 * Hosts de construtores e redes sociais. Um escritório cuja "presença" é um
 * subdomínio de construtor ou um perfil de rede não tem domínio próprio.
 */
export const BUILDER_HOSTS = [
  "wixsite.com", "wix.com", "wordpress.com", "blogspot.com", "webnode.com",
  "sites.google.com", "linktr.ee", "linkr.bio", "beacons.ai", "bio.link",
  "negocio.site", "business.site", "jimdosite.com", "weebly.com",
  "instagram.com", "facebook.com", "linkedin.com", "wa.me", "api.whatsapp.com",
];

/**
 * Expressões que SUGEREM violação do Provimento 205/2021 do CFOAB — promessa de
 * resultado, mercantilização, captação. São INDÍCIO, não veredicto: geram
 * falso positivo com facilidade (uma página que *cita* a vedação, por exemplo).
 * Todo acerto precisa de conferência humana antes de virar número publicado, e
 * nenhum escritório é identificado nominalmente na publicação.
 */
export const PROV_205_TRIGGERS = [
  "resultado garantido", "êxito garantido", "exito garantido", "garantia de êxito",
  "garantia de exito", "100% de êxito", "100% de exito", "ganhe seu processo",
  "ganhe sua causa", "vitória garantida", "vitoria garantida", "aprovação garantida",
  "aprovacao garantida", "receba seu dinheiro", "dinheiro rápido", "dinheiro rapido",
  "sem risco de perder", "advogado mais barato", "menor preço", "menor preco",
  "promoção", "promocao", "liquidação", "liquidacao", "desconto imperdível",
  "desconto imperdivel",
];

/** Caminhos típicos de blog//artigos em site jurídico. */
export const BLOG_HINTS = ["/blog", "/artigos", "/noticias", "/notícias", "/conteudo", "/conteúdos", "/publicacoes", "/publicações"];

/** Termos que indicam link para política de privacidade / aviso LGPD. */
export const PRIVACY_HINTS = ["privacidade", "privacy", "lgpd", "proteção de dados", "protecao de dados"];

/**
 * Limiares do pilar Experiência. LCP em ms; espelham os cortes "bom/ruim" do
 * Core Web Vitals do Google para não inventarmos régua própria.
 */
export const LCP_GOOD_MS = 2_500;
export const LCP_POOR_MS = 4_000;

/**
 * Free tier mensal da Places API no tier Enterprise — que é onde ficam os
 * campos que usamos (`websiteUri`, `rating`, `userRatingCount`).
 *
 * Este é um teto RÍGIDO: a coleta para ao atingi-lo, e `--max-calls` só pode
 * reduzi-lo, nunca elevá-lo. Estourar o free tier não gera erro na API — gera
 * fatura, silenciosamente.
 *
 * Verificado em 30/08/2026; o Google mudou este modelo em março/2025. Confira
 * no console antes de uma coleta grande.
 */
export const PLACES_FREE_TIER_MONTHLY = 1_000;

/**
 * Cobertura mínima para que um índice individual seja calculado.
 *
 * Sem este piso, um escritório cujo site estivesse fora do ar e do qual só
 * tivéssemos a nota do Google (cobertura 0,2) receberia índice 100 — a nota
 * máxima, por não termos conseguido medir nada. Abaixo do piso o índice sai
 * `null`: os pilares medidos ficam registrados, mas não viram nota.
 */
export const MIN_COVERAGE = 0.5;
