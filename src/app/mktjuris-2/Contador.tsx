"use client";

import { useEffect, useRef, useState } from "react";

// Número que conta de 0 até `valor` quando entra na tela, uma vez só. O
// texto em volta (prefixo e sufixo) fica fixo. Antes de contar, e com
// movimento reduzido, mostra o valor final, para o número certo estar no
// HTML (leitores de tela e quem não roda JS).
export function Contador({
  valor,
  prefixo = "",
  sufixo = "",
  duracao = 1600,
}: {
  valor: number;
  prefixo?: string;
  sufixo?: string;
  duracao?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [atual, setAtual] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let quadro = 0;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const passo = (agora: number) => {
          const t = Math.min(1, (agora - inicio) / duracao);
          // Desacelera no fim, como um contador de verdade parando.
          setAtual(Math.round(valor * (1 - Math.pow(1 - t, 3))));
          if (t < 1) quadro = requestAnimationFrame(passo);
        };
        setAtual(0);
        quadro = requestAnimationFrame(passo);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [valor, duracao]);

  return (
    <span ref={ref}>
      {prefixo}
      {atual ?? valor}
      {sufixo}
    </span>
  );
}
