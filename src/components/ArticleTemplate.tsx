import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  ArrowUpRightIcon,
  ChartUpIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@/components/icons";
import ArticleByline from "@/components/ArticleByline";
import ContactTrigger from "@/components/ContactTrigger";
import JsonLd from "@/components/JsonLd";
import NewsletterForm from "@/components/NewsletterForm";
import ArticleRichText, {
  ImageCreditLine,
  RichInline,
  type ArticleBlock,
  type ImageCredit,
} from "@/components/ArticleRichText";
import { articleSchema, breadcrumbSchema, faqSchema, schemaGraph } from "@/lib/schema";

type IconName = "clock" | "check" | "chart";

type ArticleFigure = {
  src: string;
  alt: string;
  caption: string;
};

type ArticleCard = {
  title: string;
  text: string;
};

type ArticleMetric = {
  title: string;
  text: string;
  icon: IconName;
};

type ArticleSection = {
  id: string;
  title: string;
  summary: string;
  paragraphs?: string[];
  /** Conteúdo rico (subtítulos, listas, tabelas, figuras), depois dos parágrafos. */
  blocks?: ArticleBlock[];
  figure?: ArticleFigure;
  cards?: ArticleCard[];
  metrics?: ArticleMetric[];
  quote?: string;
};

type RelatedArticle = {
  category: string;
  title: string;
  text: string;
  href: string;
  image: string;
};

export type ArticleTemplateProps = {
  number: string;
  category: string;
  title: string;
  description: string;
  cover: string;
  coverAlt: string;
  intro: string;
  sections: ArticleSection[];
  related: RelatedArticle[];
  /** Caminho do artigo, começando com "/". Usado no schema e no breadcrumb. */
  path: string;
  /** ISO 8601 — data real de publicação, não a data do build. */
  publishedAt: string;
  updatedAt?: string;
  /* Campos opcionais para guias longos. Ausentes, nada muda na página. */
  /** Rótulo em negrito antes da introdução (ex.: "Resposta curta:"). */
  introLabel?: string;
  /** Parágrafos comuns logo depois da introdução. Aceitam **negrito** e [link](/caminho). */
  lead?: string[];
  /** Ex.: "Leitura de cerca de 14 minutos". */
  readingTime?: string;
  coverCredit?: ImageCredit;
  /** Quantos itens o sumário lateral mostra. Padrão: 4. */
  tocLimit?: number;
  /** Perguntas frequentes visíveis na página; também geram o FAQPage no JSON-LD. */
  faq?: ArticleFaqItem[];
  /** Aviso discreto depois do FAQ. */
  notice?: string;
  cta?: ArticleCta;
  /** Lista de fontes. Aceita [link](url). */
  sources?: string[];
};

type ArticleFaqItem = {
  question: string;
  answer: string;
};

type ArticleCta = {
  title: string;
  /** Texto com link, ex.: "[Agende um diagnóstico](/servicos) com o time...". */
  text: string;
  /** Texto do botão que abre o formulário de contato (padrão: "Agende um diagnóstico"). */
  label?: string;
};

const METRIC_ICONS = {
  clock: ClockIcon,
  check: CheckCircleIcon,
  chart: ChartUpIcon,
};

export default function ArticleTemplate({
  number,
  category,
  title,
  description,
  cover,
  coverAlt,
  intro,
  sections,
  related,
  path,
  publishedAt,
  updatedAt,
  introLabel,
  lead,
  readingTime,
  coverCredit,
  tocLimit = 4,
  faq,
  notice,
  cta,
  sources,
}: ArticleTemplateProps) {
  return (
    <main className="flex-1 bg-white">
      <JsonLd
        schema={schemaGraph(
          articleSchema({
            path,
            headline: title,
            description,
            image: cover,
            section: category,
            publishedAt,
            updatedAt,
          }),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Notícias", path: "/noticias" },
            { name: title, path },
          ]),
          ...(faq && faq.length > 0 ? [faqSchema(path, faq)] : []),
        )}
      />
      <Header />

      <article>
        <header className="relative overflow-hidden bg-black px-6 pb-20 pt-28 text-white sm:px-8 sm:pb-24 lg:px-[5%] lg:pb-28 lg:pt-32">
          <Image
            src={cover}
            alt={coverAlt}
            fill
            quality={90}
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />

          <div className="relative z-10 mx-auto max-w-6xl">
            <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-24 hidden select-none lg:block">
              <span className="font-canela text-[18rem] leading-none text-white/[0.05]">
                {number}
              </span>
            </div>
            <div className="relative max-w-4xl">
              <span className="font-canela text-xs font-bold uppercase tracking-wider text-[#588DFF]">
                {category}
              </span>
              <h1 className="font-canela mt-5 text-[2rem] leading-[1.12] sm:text-6xl sm:leading-[1.03] lg:text-7xl lg:leading-[1.03]">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-8 sm:text-xl">
                {description}
              </p>
              <ArticleByline publishedAt={publishedAt} updatedAt={updatedAt} readingTime={readingTime} />
            </div>
          </div>
          {coverCredit ? (
            <p className="absolute bottom-4 right-6 z-10 text-[0.7rem] text-white/45 sm:right-8 lg:right-[5%]">
              <ImageCreditLine credit={coverCredit} />
            </p>
          ) : null}
        </header>

        <div className="px-6 py-16 sm:px-8 sm:py-20 lg:px-[5%] lg:py-28">
          {/* minmax(0,1fr) também no mobile: sem isso, conteúdo largo (tabelas com
              min-width) estica a coluna e a página inteira ganha rolagem lateral. */}
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
            <div className="min-w-0 max-w-3xl">
              <p className="font-canela text-xl leading-[1.35] text-neutral-900 sm:text-3xl">
                {introLabel ? <strong className="font-semibold">{introLabel} </strong> : null}
                {intro}
              </p>

              {lead && lead.length > 0 ? (
                <div className="text-base leading-relaxed text-neutral-600 sm:text-lg">
                  {lead.map((paragraph) => (
                    <p key={paragraph} className="mt-6">
                      <RichInline text={paragraph} />
                    </p>
                  ))}
                </div>
              ) : null}

              <div className="mt-12 space-y-10 text-base leading-relaxed text-neutral-600 sm:text-lg">
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <h2 className="font-canela text-2xl leading-tight text-neutral-900 sm:text-4xl">
                      {section.title}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="mt-5">
                        {paragraph}
                      </p>
                    ))}

                    {section.blocks ? <ArticleRichText blocks={section.blocks} /> : null}

                    {section.figure ? (
                      <figure className="mt-8">
                        <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                          <Image
                            src={section.figure.src}
                            alt={section.figure.alt}
                            fill
                            quality={90}
                            sizes="(min-width: 1024px) 48rem, 100vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-3 text-xs leading-relaxed text-neutral-500">
                          {section.figure.caption}
                        </figcaption>
                      </figure>
                    ) : null}

                    {section.cards ? (
                      <div className="mt-7 grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 sm:grid-cols-3">
                        {section.cards.map((card, index) => {
                          const isBlue = index % 2 === 1;

                          return (
                            <div
                              key={card.title}
                              className={isBlue ? "bg-[#3A43E3] p-6 text-white sm:p-7" : "bg-white p-6 sm:p-7"}
                            >
                              <span className={`font-canela text-xs font-bold tracking-wider ${isBlue ? "text-white/65" : "text-[#3A43E3]"}`}>
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <h3 className={`font-canela mt-5 text-xl sm:text-2xl ${isBlue ? "text-white" : "text-neutral-900"}`}>
                                {card.title}
                              </h3>
                              <p className={`mt-3 text-sm leading-relaxed ${isBlue ? "text-white/80" : "text-neutral-600"}`}>
                                {card.text}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    ) : null}

                    {section.metrics ? (
                      <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                        {section.metrics.map((metric) => {
                          const Icon = METRIC_ICONS[metric.icon];

                          return (
                            <li key={metric.title} className="border border-neutral-200 bg-white p-5">
                              <span className="flex h-9 w-9 items-center justify-center bg-[#3A43E3]/10 text-[#3A43E3]">
                                <Icon className="h-5 w-5" />
                              </span>
                              <strong className="mt-5 block text-sm font-semibold text-neutral-900">
                                {metric.title}
                              </strong>
                              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                {metric.text}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}

                    {section.quote ? (
                      <blockquote className="font-canela mt-8 text-xl leading-[1.3] text-neutral-900 sm:text-3xl">
                        “{section.quote}”
                      </blockquote>
                    ) : null}
                  </section>
                ))}

                {faq && faq.length > 0 ? (
                  <section id="perguntas-frequentes" className="scroll-mt-28">
                    <h2 className="font-canela text-2xl leading-tight text-neutral-900 sm:text-4xl">
                      Perguntas frequentes
                    </h2>
                    <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                      {faq.map((item) => (
                        <div key={item.question} className="py-6">
                          <h3 className="font-canela text-lg leading-tight text-neutral-900 sm:text-2xl">
                            {item.question}
                          </h3>
                          <p className="mt-3">{item.answer}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null}

                {notice ? (
                  <p className="border-l-2 border-[#3A43E3] bg-neutral-50 px-5 py-4 text-sm italic leading-relaxed text-neutral-600">
                    {notice}
                  </p>
                ) : null}

                {cta ? (
                  <section className="bg-[#101317] p-7 text-white sm:p-9">
                    <h2 className="font-canela text-xl leading-tight sm:text-3xl">{cta.title}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base [&_a]:text-white [&_a]:decoration-white/40">
                      <RichInline text={cta.text} />
                    </p>
                    <ContactTrigger className="mt-7 inline-flex items-center gap-3 bg-[#3A43E3] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_10px_30px_-10px_rgba(58,67,227,0.8)] transition-colors hover:bg-[#2f37c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      {cta.label ?? "Agende um diagnóstico"}
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </ContactTrigger>
                  </section>
                ) : null}

                {sources && sources.length > 0 ? (
                  <section id="fontes" className="scroll-mt-28">
                    <h2 className="font-canela text-xl leading-tight text-neutral-900 sm:text-3xl">
                      Fontes do artigo
                    </h2>
                    <ul className="mt-5 list-disc space-y-2 pl-6 text-sm leading-relaxed marker:text-[#3A43E3]">
                      {sources.map((source) => (
                        <li key={source} className="pl-1">
                          <RichInline text={source} />
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}
              </div>

              <section className="mt-14 grid overflow-hidden bg-[#3A43E3] text-white sm:grid-cols-[1fr_0.8fr]">
                <div className="p-7 sm:p-8">
                  <span className="font-canela text-xs font-bold uppercase tracking-wider text-white/65">
                    Conteúdos da Scale
                  </span>
                  <h2 className="font-canela mt-4 text-2xl leading-[1.1] sm:text-4xl">
                    Receba os próximos artigos antes de todo mundo.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    Estratégias de aquisição, aprendizados de campanha e
                    bastidores de operações para escritórios que querem crescer
                    com mais critério.
                  </p>
                </div>

                <NewsletterForm
                  endpoint="/api/lead-blog"
                  formClassName="m-4 bg-white p-6 text-neutral-900 sm:m-5"
                  label="Deixe seu melhor e-mail"
                  labelClassName="font-canela text-lg"
                  inputClassName="mt-5 w-full border-b border-neutral-300 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#3A43E3]"
                  buttonClassName="mt-5 inline-flex w-full items-center justify-between gap-3 bg-[#101317] px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black"
                  buttonText="Quero receber os artigos"
                  disclaimer="Sem spam. Apenas conteúdos da Scale."
                />
              </section>
            </div>

            <aside className="h-fit border-t border-neutral-200 pt-6 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3A43E3]">
                Neste artigo
              </p>
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-neutral-600">
                {sections.slice(0, tocLimit).map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-3 transition-colors hover:text-[#3A43E3]"
                    >
                      <span className="font-canela text-xs font-bold text-[#3A43E3]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.summary}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>

        <section className="bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-[5%] lg:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-canela text-xs font-bold uppercase tracking-wider text-[#3A43E3]">
                  Continue lendo
                </span>
                <h2 className="font-canela mt-4 text-3xl leading-tight text-neutral-900 sm:text-5xl">
                  Artigos relacionados
                </h2>
              </div>
              <Link
                href="/#conteudos"
                className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3A43E3] transition-opacity hover:opacity-70"
              >
                Ver todos os conteúdos
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {related.map((article) => (
                <Link
                  key={article.title}
                  href={article.href}
                  className="group flex overflow-hidden border border-neutral-200 transition-colors hover:border-[#3A43E3]"
                >
                  <div className="flex w-full flex-col">
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                      <Image
                        src={article.image}
                        alt=""
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 24rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-h-64 flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#3A43E3]">
                          {article.category}
                        </p>
                        <h3 className="font-canela mt-5 text-xl leading-tight text-neutral-900 sm:text-2xl">
                          {article.title}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                          {article.text}
                        </p>
                      </div>
                      <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3A43E3]">
                        Ler artigo
                        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      <Footer />
    </main>
  );
}
