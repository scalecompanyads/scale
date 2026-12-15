const DATE_FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

const formatDate = (iso: string) => DATE_FORMATTER.format(new Date(iso));

type ArticleBylineProps = {
  /** ISO 8601 — a data real de publicação, não a data do build. */
  publishedAt: string;
  updatedAt?: string;
  /** Opcional, ex.: "Leitura de cerca de 14 minutos". */
  readingTime?: string;
};

/**
 * Assinatura e data visíveis no cabeçalho do artigo. A data precisa aparecer na
 * página, e não só no JSON-LD: `datePublished` sem data visível é sinal fraco
 * para o Google e deixa o leitor (e o jornalista que for citar) sem saber
 * quando o texto foi escrito.
 */
export default function ArticleByline({
  publishedAt,
  updatedAt,
  readingTime,
}: ArticleBylineProps) {
  return (
    <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-white/50">
      <span>Scale Company</span>
      <span aria-hidden="true">·</span>
      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      {updatedAt && updatedAt !== publishedAt ? (
        <>
          <span aria-hidden="true">·</span>
          <span>
            Atualizado em <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          </span>
        </>
      ) : null}
      {readingTime ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
        </>
      ) : null}
    </p>
  );
}
