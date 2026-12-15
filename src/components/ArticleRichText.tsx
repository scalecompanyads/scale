import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Blocos de conteúdo rico para artigos longos (guias): subtítulos, listas,
 * tabelas e figuras com crédito. É opcional no ArticleTemplate — os artigos que
 * só usam `paragraphs` continuam renderizando exatamente como antes.
 *
 * O texto aceita duas marcações inline, nada além disso:
 *   **negrito**  e  [texto do link](/caminho-ou-url)
 * Links que começam com "/" viram <Link>; os externos abrem em nova aba.
 */

export type ImageCredit = {
  author: string;
  /** Página da foto no banco de imagens. */
  href: string;
  source: string;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | {
      type: "figure";
      src: string;
      alt: string;
      caption?: string;
      credit?: ImageCredit;
    };

const INLINE_PATTERN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

const LINK_CLASS =
  "text-[#3A43E3] underline decoration-[#3A43E3]/30 underline-offset-4 transition-colors hover:decoration-[#3A43E3]";

export function RichInline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));

    if (match[1] !== undefined) {
      nodes.push(
        <strong key={index} className="font-semibold text-neutral-900">
          {match[1]}
        </strong>,
      );
    } else {
      const label = match[2];
      const href = match[3];
      nodes.push(
        href.startsWith("/") ? (
          <Link key={index} href={href} className={LINK_CLASS}>
            {label}
          </Link>
        ) : (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {label}
          </a>
        ),
      );
    }

    cursor = index + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

export function ImageCreditLine({ credit }: { credit: ImageCredit }) {
  return (
    <>
      Foto:{" "}
      <a href={credit.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">
        {credit.author}
      </a>{" "}
      / {credit.source}
    </>
  );
}

export default function ArticleRichText({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className="mt-5">
                <RichInline text={block.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={index} className="font-canela mt-9 text-2xl leading-tight text-neutral-900 sm:text-[1.7rem]">
                <RichInline text={block.text} />
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="mt-5 list-disc space-y-3 pl-6 marker:text-[#3A43E3]">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    <RichInline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="mt-5 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-[#3A43E3]">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    <RichInline text={item} />
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={index} className="mt-7 overflow-x-auto border border-neutral-200">
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-relaxed">
                  <thead className="bg-[#101317] text-white">
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-neutral-200 align-top even:bg-neutral-50">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`px-4 py-3 ${cellIndex === 0 ? "font-medium text-neutral-900" : "text-neutral-600"}`}
                          >
                            <RichInline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "figure":
            return (
              <figure key={index} className="mt-8">
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 48rem, 100vw"
                    className="object-cover"
                  />
                </div>
                {block.caption || block.credit ? (
                  <figcaption className="mt-3 text-xs leading-relaxed text-neutral-500">
                    {block.caption}
                    {block.caption && block.credit ? " " : null}
                    {block.credit ? <ImageCreditLine credit={block.credit} /> : null}
                  </figcaption>
                ) : null}
              </figure>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
