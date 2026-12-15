import { siteOgImage } from "@/lib/site-og";

export const SITE_URL = "https://www.scalecompany.com.br";

/**
 * @id estáveis: qualquer entidade do site referencia a organização e o site por
 * esses identificadores em vez de repetir o objeto inteiro. É o que permite ao
 * Google entender que o autor do artigo e a empresa do rodapé são a mesma coisa.
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

const ORGANIZATION_DESCRIPTION =
  "Agência de marketing jurídico que transforma a presença digital de escritórios de advocacia em aquisição previsível: estratégia, tráfego pago, landing pages, design, conteúdo e CRM em uma única operação.";

/** Mesmos perfis listados em src/components/Footer.tsx. */
const SOCIAL_PROFILES = [
  "https://www.instagram.com/scalecompany_/",
  "https://br.linkedin.com/company/scale-company-br",
  "https://www.facebook.com/p/Scale-Company-100083140584010/",
  "https://www.youtube.com/@scalecompanyassessoria",
];

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Scale Company",
    url: SITE_URL,
    description: ORGANIZATION_DESCRIPTION,
    email: "contato@scalecompany.com.br",
    telephone: "+55-22-99764-7844",
    logo: {
      // PNG, não SVG: o Google não documenta suporte a SVG no campo `logo`.
      "@type": "ImageObject",
      url: absoluteUrl("/images/scale-logo.png"),
      width: 1080,
      height: 268,
    },
    image: absoluteUrl(siteOgImage.url),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Hugo Musso, Praia da Costa",
      addressLocality: "Vila Velha",
      addressRegion: "ES",
      postalCode: "29101-280",
      addressCountry: "BR",
    },
    areaServed: { "@type": "Country", name: "Brasil" },
    sameAs: SOCIAL_PROFILES,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Scale Company",
    description: ORGANIZATION_DESCRIPTION,
    inLanguage: "pt-BR",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

type ArticleSchemaInput = {
  /** Caminho da página, começando com "/". */
  path: string;
  headline: string;
  description: string;
  /** Caminho da imagem de capa, começando com "/". */
  image: string;
  section: string;
  /** ISO 8601 com fuso — a data real de publicação, não a data do build. */
  publishedAt: string;
  updatedAt?: string;
};

export function articleSchema({
  path,
  headline,
  description,
  image,
  section,
  publishedAt,
  updatedAt,
}: ArticleSchemaInput) {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: absoluteUrl(path),
    url: absoluteUrl(path),
    headline,
    description,
    image: absoluteUrl(image),
    articleSection: section,
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

type BreadcrumbStep = {
  name: string;
  /** Caminho da página, começando com "/". */
  path: string;
};

export function breadcrumbSchema(trail: BreadcrumbStep[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}

type FaqItem = {
  question: string;
  /** Texto puro: o mesmo que aparece visível na página. */
  answer: string;
};

/**
 * FAQPage para artigos que têm uma seção de perguntas frequentes visível. As
 * perguntas e respostas precisam ser as mesmas da página — o Google ignora (ou
 * penaliza) FAQ marcada que o leitor não vê.
 */
export function faqSchema(path: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "pt-BR",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/**
 * Agrupa as entidades de uma página em um único bloco JSON-LD. Preferimos um
 * `@graph` a vários `<script>` soltos porque as referências por `@id` só se
 * resolvem dentro do mesmo documento.
 */
export function schemaGraph(...entities: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": entities,
  };
}
