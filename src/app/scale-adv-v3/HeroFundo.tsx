"use client";

import { useEffect, useRef } from "react";

// Fundo da hero: preto com um spotlight em azul Scale atrás do título, grade
// parada de 44 px que some nas bordas, grão quase invisível e base que
// escurece. Tudo CSS (scale-adv-v3.css, "Fundo da hero"): nenhuma imagem é
// baixada e nenhum loop roda.
//
// Adaptado do "noise-dark-blue-gradient-with-squares" (21st.dev): lá a grade
// andava na diagonal e o ruído era um canvas redesenhado a cada quadro; aqui
// a grade é estática, o ruído é um SVG fixo e o azul é o da marca. O único
// JS é a célula que acende sob o mouse, que só reposiciona um <div>.
export function HeroFundo() {
  return (
    <div className="sv3-hero__fundo" aria-hidden="true">
      <div className="sv3-fundo__spot" />
      <div className="sv3-fundo__grade" />
      <HeroCelula />
      <div className="sv3-fundo__grao" />
      <div className="sv3-fundo__base" />
    </div>
  );
}

const CELULA = 44; // igual a --sv3-celula no CSS

function HeroCelula() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const celula = ref.current;
    const fundo = celula?.parentElement;
    // O fundo fica atrás do conteúdo (z-index -1): quem recebe o mouse é a
    // seção inteira.
    const hero = fundo?.parentElement;
    if (!celula || !fundo || !hero) return;

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = fundo.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) / CELULA) * CELULA;
      const y = Math.floor((e.clientY - r.top) / CELULA) * CELULA;
      celula.style.transform = `translate(${x}px, ${y}px)`;
      celula.classList.add("is-on");
    };
    const sair = () => celula.classList.remove("is-on");

    hero.addEventListener("pointermove", mover);
    hero.addEventListener("pointerleave", sair);
    return () => {
      hero.removeEventListener("pointermove", mover);
      hero.removeEventListener("pointerleave", sair);
    };
  }, []);

  return <div ref={ref} className="sv3-fundo__celula" />;
}
