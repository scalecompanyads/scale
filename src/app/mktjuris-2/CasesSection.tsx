"use client";

import { useEffect, useRef, useState } from "react";

// Depoimentos em vídeo, em carrossel de cards verticais (referência: "An
// example of the results of our work"). São os mesmos quatro vídeos da
// /scale-adv-v3 (VideoDepoimentos.tsx), pelos mesmos arquivos, não cópias.
//
// Sem legenda nos cards: só o vídeo (pedido de 16/10/2026).
//
// Cada vídeo roda mudo enquanto está na tela; "Ver depoimento" liga o som e
// volta ao começo, um por vez.
type Depoimento = {
  id: string;
  src: string;
  poster: string;
};

const depoimentos: Depoimento[] = [
  {
    id: "venturoti",
    src: "/scale-adv-v3/depoimento-venturoti.mp4",
    poster: "/images/scale-adv-v3/depoimento-venturoti-poster.webp",
  },
  {
    id: "bichara",
    src: "/scale-advogados/assets/bichara.mp4",
    poster: "/scale-advogados/assets/capa-depoimento-bichara.webp",
  },
  {
    id: "vitor",
    src: "/scale-advogados/assets/depoimento-vitor.mp4",
    poster: "/scale-advogados/assets/capa-drvitor-miranda.webp",
  },
  {
    id: "cliente-4",
    src: "/scale-adv-v3/depoimento-cliente-4.mp4",
    poster: "/images/scale-adv-v3/depoimento-cliente-4-poster.webp",
  },
];

export function CasesSection() {
  const trilho = useRef<HTMLOListElement>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [comSom, setComSom] = useState<string | null>(null);

  useEffect(() => {
    const videos = Object.values(refs.current).filter(Boolean) as HTMLVideoElement[];
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!reduzir || !v.muted) v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.35 },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  function verDepoimento(id: string) {
    for (const [outro, v] of Object.entries(refs.current)) {
      if (v && outro !== id) v.muted = true;
    }
    const v = refs.current[id];
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setComSom(id);
  }

  function silenciar(id: string) {
    const v = refs.current[id];
    if (v) v.muted = true;
    setComSom(null);
  }

  // Um card por vez, com volta: depois do último vem o primeiro, e antes
  // do primeiro, o último. O card da vez é o mais perto do centro do trilho.
  function andar(direcao: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    const centro = el.scrollLeft + el.clientWidth / 2;
    let atual = 0;
    cards.forEach((c, i) => {
      const meio = c.offsetLeft + c.offsetWidth / 2;
      const melhor = cards[atual].offsetLeft + cards[atual].offsetWidth / 2;
      if (Math.abs(meio - centro) < Math.abs(melhor - centro)) atual = i;
    });
    const alvo = cards[(atual + direcao + cards.length) % cards.length];
    el.scrollTo({ left: alvo.offsetLeft - (el.clientWidth - alvo.offsetWidth) / 2, behavior: "smooth" });
  }

  return (
    <section className="m2-cases" id="cases" aria-labelledby="m2-cases-title">
      <div className="m2-cases__head">
        <h2 id="m2-cases-title" className="m2-display m2-display--claro m2-cases__titulo">
          <span className="m2-display__linha">Quem já está</span>
          <span className="m2-display__linha m2-display__linha--recuo">
            <span className="m2-grad">com a Scale</span>
          </span>
        </h2>
        <p className="m2-cases__sub">
          Advogados contando, com a própria voz, o que mudou no escritório.
        </p>
      </div>

      <ol className="m2-cases__trilho" ref={trilho}>
        {depoimentos.map((d, i) => {
          const ativo = comSom === d.id;
          return (
            <li className="m2-case" key={d.id}>
              <div className="m2-case__capa">
                <span className="m2-case__rotulo">depoimento</span>
                <span className="m2-case__num">#{i + 1}</span>
                <video
                  ref={(el) => {
                    refs.current[d.id] = el;
                  }}
                  src={d.src}
                  poster={d.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="m2-case__video"
                  onClick={() => (ativo ? silenciar(d.id) : verDepoimento(d.id))}
                />
                {ativo ? (
                  <button type="button" className="m2-case__som m2-case__som--mini" onClick={() => silenciar(d.id)}>
                    Silenciar
                  </button>
                ) : (
                  <button
                    type="button"
                    className="m2-case__som"
                    onClick={() => verDepoimento(d.id)}
                    aria-label="Ver depoimento com áudio, do começo"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
                    </svg>
                    Ver depoimento
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="m2-cases__setas">
        <button type="button" onClick={() => andar(-1)} aria-label="Depoimento anterior">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <button type="button" onClick={() => andar(1)} aria-label="Próximo depoimento">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
