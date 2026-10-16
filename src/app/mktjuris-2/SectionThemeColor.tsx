"use client";

import { useEffect } from "react";

// O Safari do iPhone pinta a barra de cima e tinge o blur da barra de baixo
// com o theme-color, e anima a troca quando o conteúdo do meta muda. A LP
// alterna dobras pretas e brancas, então a cor segue a dobra que ocupa mais
// tela: o meta passa a dizer a background-color dela, lida do CSS (não há
// segunda lista de cores para manter). Sem isto, o valor inicial do layout
// (preto, a hero) ficaria cravado até o rodapé, inclusive sobre a dobra
// branca do Motor.
export function SectionThemeColor() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const dobras = Array.from(
      document.querySelectorAll<HTMLElement>(".mj-page > section, .mj-page > footer, .m2-abertura__palco"),
    );
    if (!meta || dobras.length === 0) return;

    let quadro = 0;

    const medir = () => {
      quadro = 0;
      const alturaTela = window.innerHeight;
      let emTela: HTMLElement | null = null;
      let maiorArea = 0;
      for (const dobra of dobras) {
        const r = dobra.getBoundingClientRect();
        const visivel = Math.min(r.bottom, alturaTela) - Math.max(r.top, 0);
        if (visivel > maiorArea) {
          maiorArea = visivel;
          emTela = dobra;
        }
      }
      if (!emTela) return;
      const cor = getComputedStyle(emTela).backgroundColor;
      // Dobra sem fundo próprio não tem cor para dar: mantém a anterior.
      if (cor === "rgba(0, 0, 0, 0)" || cor === "transparent") return;
      if (meta.content !== cor) meta.content = cor;
    };

    // Uma medição por quadro, por mais eventos de scroll que cheguem.
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };

    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, []);

  return null;
}
