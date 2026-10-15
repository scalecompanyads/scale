"use client";

import { useEffect, useRef } from "react";

// Vídeo decorativo de card: mudo, em loop, sem controles. Não baixa nada
// até chegar perto da tela (preload="none" + IntersectionObserver), e pausa
// quando sai dela. O poster segura o espaço enquanto isso. Arquivo sem faixa
// de áudio (comprimido com -an), então `muted` aqui é só o que o navegador
// exige para autoplay.
export function VideoAmbiente({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="sv3-midia sv3-midia--video"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
