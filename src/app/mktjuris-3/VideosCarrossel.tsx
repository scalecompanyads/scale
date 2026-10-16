"use client";

import { useCallback } from "react";
import { Carrossel } from "./Carrossel";

// Depoimentos em vídeo da faixa "Quem roda a máquina conta". São os mesmos
// quatro vídeos da /mktjuris-2 e da /scale-adv-v3, pelos mesmos arquivos.
// preload="none": nenhum vídeo baixa antes do play; a capa segura o lugar.
const videos = [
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

export function VideosCarrossel() {
  // Vídeo que saiu da faixa visível para de tocar.
  const pausarForaDaTela = useCallback((trilho: HTMLUListElement) => {
    const caixa = trilho.getBoundingClientRect();
    trilho.querySelectorAll("video").forEach((v) => {
      const r = v.getBoundingClientRect();
      if (r.right <= caixa.left + 8 || r.left >= caixa.right - 8) v.pause();
    });
  }, []);

  // Um depoimento com som por vez.
  const aoTocar = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const atual = e.currentTarget;
    atual
      .closest(".mj-car__trilho")
      ?.querySelectorAll("video")
      .forEach((v) => {
        if (v !== atual) v.pause();
      });
  };

  return (
    <Carrossel label="Depoimentos em vídeo de clientes" className="mj-vid" onMover={pausarForaDaTela}>
      {videos.map((v, i) => (
        <li className="mj-vid__item" key={v.id}>
          <video
            className="mj-vid__video"
            src={v.src}
            poster={v.poster}
            controls
            playsInline
            preload="none"
            onPlay={aoTocar}
            aria-label={`Depoimento em vídeo ${i + 1} de ${videos.length}`}
          />
        </li>
      ))}
    </Carrossel>
  );
}
