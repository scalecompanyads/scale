"use client";

import { useEffect, useRef, useState } from "react";

// Quatro espaços de depoimento em vídeo. Os dois primeiros são os vídeos
// reais que as LPs /scale-advogados* já usam, o terceiro é da Monteiro
// Venturoti e o quarto veio do Instagram. Para trocar um: `src` e `poster`.
//
// Comportamento: cada vídeo roda mudo e em loop enquanto está na tela (o
// IntersectionObserver só dá play no que aparece, para não baixar quatro
// vídeos de uma vez). "Ver depoimento" liga o áudio e volta ao começo; só um
// toca com som por vez. Tocar de novo no vídeo com som volta ao modo mudo.
type Depoimento = {
  id: string;
  src?: string;
  poster?: string;
  /** Nome e área do cliente. Sem legenda enquanto não houver o dado certo. */
  legenda?: string;
  placeholder: string;
};

const depoimentos: Depoimento[] = [
  {
    id: "bichara",
    src: "/scale-advogados/assets/bichara.mp4",
    poster: "/scale-advogados/assets/capa-depoimento-bichara.webp",
    placeholder: "Depoimento em vídeo 9:16",
  },
  {
    id: "vitor",
    src: "/scale-advogados/assets/depoimento-vitor.mp4",
    poster: "/scale-advogados/assets/capa-drvitor-miranda.webp",
    placeholder: "Depoimento em vídeo 9:16",
  },
  {
    // Monteiro Venturoti (advocacia previdenciária). Original de 45,5 MB
    // (1080x1920, 65 s) recodificado para 540x960, H.264 crf 30, áudio AAC
    // mono 64 kbps, faststart: 2,47 MB. O áudio fica: é ele que o botão
    // "Ver depoimento" liga.
    id: "venturoti",
    src: "/scale-adv-v3/depoimento-venturoti.mp4",
    poster: "/images/scale-adv-v3/depoimento-venturoti-poster.webp",
    placeholder: "Depoimento em vídeo 9:16",
  },
  {
    // Baixado do Instagram já bem comprimido (8,4 MB, 720x1280, 108 s, 566
    // kbps). Recodificado para 540x960, H.264 crf 30, áudio AAC mono 48 kbps,
    // faststart: 3,44 MB, sem diferença visível para o original.
    id: "cliente-4",
    src: "/scale-adv-v3/depoimento-cliente-4.mp4",
    poster: "/images/scale-adv-v3/depoimento-cliente-4-poster.webp",
    placeholder: "Depoimento em vídeo 9:16",
  },
];

export function VideoDepoimentos() {
  const [comSom, setComSom] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});
  const gradeRef = useRef<HTMLDivElement>(null);
  // `src` e `poster` só entram quando a grade chega a ~1,5 tela de distância.
  // Antes, os quatro vídeos (preload="metadata") e os quatro posters eram
  // pedidos no primeiro segundo da página, junto com o JS — ver VideoAmbiente.
  const [perto, setPerto] = useState(false);

  useEffect(() => {
    const grade = gradeRef.current;
    if (!grade) return;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setPerto(true);
        observer.disconnect();
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(grade);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!perto) return;
    const videos = Object.values(refs.current).filter(Boolean) as HTMLVideoElement[];
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          const video = entrada.target as HTMLVideoElement;
          if (entrada.isIntersecting) {
            // Com movimento reduzido, nada começa sozinho: só com o clique.
            if (!reduzir || !video.muted) video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.35 },
    );
    videos.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, [perto]);

  function verDepoimento(id: string) {
    for (const [outroId, video] of Object.entries(refs.current)) {
      if (video && outroId !== id) video.muted = true;
    }
    const video = refs.current[id];
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    setComSom(id);
  }

  function silenciar(id: string) {
    const video = refs.current[id];
    if (video) video.muted = true;
    setComSom(null);
  }

  return (
    <div className="sv3-videos" ref={gradeRef}>
      {depoimentos.map((d) => {
        const ativo = comSom === d.id;
        return (
          <figure className="sv3-video" key={d.id}>
            <div className="sv3-video__frame">
              {d.src ? (
                <>
                  <video
                    ref={(el) => {
                      refs.current[d.id] = el;
                    }}
                    src={perto ? d.src : undefined}
                    poster={perto ? d.poster : undefined}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="sv3-video__media"
                    onClick={() => (ativo ? silenciar(d.id) : verDepoimento(d.id))}
                  />
                  {ativo ? (
                    <button
                      type="button"
                      className="sv3-video__btn sv3-video__btn--mini"
                      onClick={() => silenciar(d.id)}
                    >
                      Silenciar
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="sv3-video__btn"
                      onClick={() => verDepoimento(d.id)}
                      aria-label="Ver depoimento com áudio, do começo"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
                      </svg>
                      Ver depoimento
                    </button>
                  )}
                </>
              ) : (
                <div className="sv3-ph sv3-ph--claro">
                  <span className="sv3-ph__label">{d.placeholder}</span>
                </div>
              )}
            </div>
            {d.legenda ? <figcaption className="sv3-video__legenda">{d.legenda}</figcaption> : null}
          </figure>
        );
      })}
    </div>
  );
}
