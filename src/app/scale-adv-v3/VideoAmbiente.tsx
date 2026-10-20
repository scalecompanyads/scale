"use client";

import { useEffect, useRef, useState } from "react";

// Vídeo decorativo de card: mudo, em loop, sem controles. Não baixa NADA
// (nem o poster) até chegar perto da tela, e pausa quando sai dela.
//
// O poster também espera: `<video poster>` é baixado no carregamento da
// página, esteja o vídeo onde estiver, e eram 9 posters + 4 vídeos de
// depoimento disputando banda com o JS no primeiro segundo — o que atrasa a
// hidratação, o GTM e o PageView do Pixel (connect rate). Agora `src` e
// `poster` só entram no DOM a ~1,5 tela de distância; o fundo do card segura
// o espaço até lá (o pai tem tamanho próprio, não há salto de layout).
//
// Arquivo sem faixa de áudio (comprimido com -an), então `muted` aqui é só o
// que o navegador exige para autoplay.
export function VideoAmbiente({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [perto, setPerto] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Observa a seção, não o vídeo: no celular as etapas do Método são um
    // carrossel horizontal, e o IntersectionObserver recorta pelo overflow
    // dele — o card 2 em diante nunca estaria "perto" até ser arrastado para
    // a tela, e apareceria vazio enquanto o poster baixa.
    const alvo = video.closest("section") ?? video;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setPerto(true);
        observer.disconnect();
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(alvo);
    return () => observer.disconnect();
  }, []);

  // O play/pause só começa depois que o `src` já está no elemento: observar
  // antes faria o play() de um vídeo sem fonte falhar e não ser repetido.
  useEffect(() => {
    const video = ref.current;
    if (!perto || !video) return;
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
  }, [perto]);

  return (
    <video
      ref={ref}
      className="sv3-midia sv3-midia--video"
      src={perto ? src : undefined}
      poster={perto ? poster : undefined}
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
