import type { MetadataRoute } from "next";

const BASE_URL = "https://www.scalecompany.com.br";

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  /**
   * Data real da última alteração de conteúdo (ISO 8601). Quando ausente, cai na
   * data do build. Preenchemos onde a data é conhecida porque um `lastmod` que
   * muda a cada deploy, mesmo sem o conteúdo mudar, faz o Google descartar o
   * campo — e aí ele deixa de ajudar exatamente onde importa.
   */
  lastModified?: string;
};

const ROUTES: Entry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/servicos", changeFrequency: "monthly", priority: 0.8 },
  { path: "/servicos/trafego-pago", changeFrequency: "monthly", priority: 0.8 },
  { path: "/servicos/landing-pages", changeFrequency: "monthly", priority: 0.8 },
  { path: "/servicos/seo-juridico", changeFrequency: "monthly", priority: 0.8 },
  { path: "/sobre", changeFrequency: "monthly", priority: 0.7 },
  { path: "/cases", changeFrequency: "monthly", priority: 0.7 },
  { path: "/cases/vinicio-rodrigues", changeFrequency: "monthly", priority: 0.6 },
  { path: "/noticias", changeFrequency: "weekly", priority: 0.7 },
  {
    path: "/conteudos/aquisicao-juridica-operacao-continua",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-08-22T15:55:48-03:00",
  },
  {
    path: "/conteudos/google-ads-para-advogados",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-08-20T15:22:38-03:00",
  },
  {
    path: "/conteudos/landing-pages-juridicas",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-08-20T15:22:38-03:00",
  },
  {
    path: "/conteudos/previsibilidade-na-aquisicao-juridica",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-08-22T15:55:48-03:00",
  },
  {
    path: "/conteudos/trafego-pago-para-advogados-oab",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-12-15T12:25:04-03:00",
  },
  {
    path: "/conteudos/revisao-provimento-205",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-12-18T14:45:00-03:00",
  },
  {
    path: "/conteudos/google-meu-negocio-para-advogados",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-12-21T22:07:31-03:00",
  },
  {
    path: "/conteudos/ia-na-advocacia-oab",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-12-23T00:05:00-03:00",
  },
  {
    path: "/conteudos/chatgpt-para-advogados",
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: "2026-12-29T09:36:00-03:00",
  },
  { path: "/scale-advogados", changeFrequency: "monthly", priority: 0.5 },
  { path: "/politica-de-privacidade", changeFrequency: "yearly", priority: 0.3 },
  { path: "/termos-de-uso", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  return ROUTES.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: lastModified ? new Date(lastModified) : buildDate,
    changeFrequency,
    priority,
  }));
}
