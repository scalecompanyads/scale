"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./mktjuris-carrossel.css";

// Faixa horizontal com scroll-snap e setas, usada pelos vídeos do
// ecossistema e pelos prints de WhatsApp. O arrasto/scroll nativo continua
// valendo (dedo, trackpad); as setas andam um card por vez e somem do jogo
// (disabled) nas pontas.
export function Carrossel({
  label,
  className = "",
  onMover,
  children,
}: {
  label: string;
  className?: string;
  // Chamado quando a faixa para de andar (ex.: pausar o vídeo que saiu).
  onMover?: (trilho: HTMLUListElement) => void;
  children: React.ReactNode;
}) {
  const trilho = useRef<HTMLUListElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);

  const medir = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    setInicio(el.scrollLeft <= 4);
    setFim(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    medir();
    let parado = 0;
    const onScroll = () => {
      medir();
      window.clearTimeout(parado);
      parado = window.setTimeout(() => onMover?.(el), 150);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      window.clearTimeout(parado);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", medir);
    };
  }, [medir, onMover]);

  const andar = (direcao: 1 | -1) => {
    const el = trilho.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direcao * (card.offsetWidth + gap), behavior: reduzir ? "auto" : "smooth" });
  };

  return (
    <div className={`mj-car ${className}`}>
      <ul ref={trilho} className="mj-car__trilho" aria-label={label}>
        {children}
      </ul>
      <div className="mj-car__nav">
        <button type="button" className="mj-car__seta" onClick={() => andar(-1)} disabled={inicio} aria-label="Anterior">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button type="button" className="mj-car__seta" onClick={() => andar(1)} disabled={fim} aria-label="Próximo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
