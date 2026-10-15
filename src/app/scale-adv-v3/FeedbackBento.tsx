"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Bento dos feedbacks espontâneos. Cada print fica inteiro (contain) num card
// branco — recortar cortaria texto — e o tamanho do card muda conforme o
// formato (ver "Bento dos feedbacks" no CSS). Uma lupa no canto de cada card
// avisa que ele amplia (sempre visível: no celular não há hover). Clicar num print abre em tela
// cheia num <dialog>: fecha no X, no Esc ou clicando fora; setas (teclado ou
// botões) passam para o anterior/próximo.
export type Print = { area: string; file: string; w: number; h: number; alt: string };

const BASE = "/images/depoimentos-mktjuris";

export function FeedbackBento({ prints }: { prints: Print[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState<number | null>(null);

  const abrir = (i: number) => {
    setAberto(i);
    dialogRef.current?.showModal();
  };
  const fechar = useCallback(() => dialogRef.current?.close(), []);
  const passar = useCallback(
    (delta: number) =>
      setAberto((i) => (i === null ? i : (i + delta + prints.length) % prints.length)),
    [prints.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") passar(1);
      if (e.key === "ArrowLeft") passar(-1);
    };
    const onClose = () => setAberto(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [passar]);

  const atual = aberto === null ? null : prints[aberto];

  return (
    <>
      <div className="sv3-bento">
        {prints.map((p, i) => (
          <button
            type="button"
            className={`sv3-bento__card sv3-bento__card--${p.area}`}
            key={p.file}
            onClick={() => abrir(i)}
            aria-label={`Ampliar: ${p.alt}`}
          >
            <Image
              src={`${BASE}/${p.file}`}
              alt={p.alt}
              fill
              quality={90}
              sizes={p.area.startsWith("p") ? "(min-width: 900px) 680px, 100vw" : "(min-width: 900px) 340px, 50vw"}
              className="sv3-bento__img"
            />
            <span className="sv3-bento__lupa" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="sv3-zoom"
        aria-label="Print ampliado"
        onClick={(e) => {
          // Clique fora do print (no fundo escuro) fecha.
          if (e.target === e.currentTarget) fechar();
        }}
      >
        {atual ? (
          <>
            <Image
              key={atual.file}
              src={`${BASE}/${atual.file}`}
              alt={atual.alt}
              width={atual.w}
              height={atual.h}
              quality={90}
              sizes="100vw"
              className="sv3-zoom__img"
            />
            <p className="sv3-zoom__legenda">
              {atual.alt}
              <span className="sv3-zoom__conta">
                {aberto! + 1} / {prints.length}
              </span>
            </p>
          </>
        ) : null}
        <button type="button" className="sv3-zoom__btn sv3-zoom__fechar" onClick={fechar} aria-label="Fechar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <button type="button" className="sv3-zoom__btn sv3-zoom__ant" onClick={() => passar(-1)} aria-label="Print anterior">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
        <button type="button" className="sv3-zoom__btn sv3-zoom__prox" onClick={() => passar(1)} aria-label="Próximo print">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
