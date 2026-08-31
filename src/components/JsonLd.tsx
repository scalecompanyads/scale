/**
 * Renderiza structured data como <script type="application/ld+json">, que é a
 * recomendação atual do Next (ver node_modules/next/dist/docs/01-app/02-guides/json-ld.md).
 * Não usar next/script: JSON-LD é dado, não código executável.
 *
 * O escape de "<" evita que uma string vinda do conteúdo feche o <script> e
 * abra caminho para XSS.
 */
export default function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
