"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { legalLogos } from "@/data/legalLogos";
import { extraLogos, extraLogoBasePath } from "@/data/legalExtraLogos";

// Escritórios que confiam na Scale (referência: "We back early / and stay
// useful" da varsity.vc). A dobra sobe por cima da abertura (margem negativa
// de uma tela no CSS) e prende a tela (sticky). A partir daí:
//
// - a rolagem traz uma logo de cada vez para o centro: a da vez fica grande,
//   as vizinhas menores e apagadas (JS, com inércia leve);
// - as fitas são uma dupla hélice que gira junto com o scroll;
// - na última tela do trilho a dobra esmaece e a de baixo (as frentes, que
//   sobem por baixo dela com margem negativa) vai aparecendo.
//
// Os logos são os mesmos da /scale-adv-v3 (LogoMarquee.tsx), lidos dos dados
// das LPs protegidas: aqui só se LÊ, nunca se edita. São brancos, para fundo
// escuro; nesta dobra clara o CSS os pinta de preto (filter), sem tocar nos
// arquivos. image2.webp está na lista mas não existe em public/ (404 também
// nas LPs de origem), por isso fica de fora.
const AUSENTES = new Set(["image2.webp"]);

const logos = [
  ...legalLogos.filter((logo) => !AUSENTES.has(logo.file)),
  ...extraLogos.map((logo) => ({ ...logo, src: `${extraLogoBasePath}/${logo.file}` })),
];

// Altura de scroll por logo, em telas.
const PASSO = 0.16;

// Dupla hélice em coordenadas do viewBox (120 x 2000): duas senoides opostas.
// O SVG tem o dobro da altura da tela; o período (400 unidades) é um quinto
// dele, então deslocar 20% da altura é uma volta inteira e o giro emenda.
function helice(fase: number) {
  const pontos: string[] = [];
  for (let y = 0; y <= 2000; y += 16) {
    const x = 60 + 38 * Math.sin((2 * Math.PI * y) / 400 + fase);
    pontos.push(`${y === 0 ? "M" : "L"}${x.toFixed(1)},${y}`);
  }
  return pontos.join(" ");
}

const FIO_A = helice(0);
const FIO_B = helice(Math.PI);

function Helice({ cores }: { cores: [string, string] }) {
  return (
    <svg className="m2-helice__svg" viewBox="0 0 120 2000" preserveAspectRatio="none" aria-hidden="true">
      {[FIO_A, FIO_B].map((d, i) => (
        <g key={i}>
          <path d={d} stroke={cores[i]} strokeWidth="20" fill="none" vectorEffect="non-scaling-stroke" />
          <path d={d} stroke="#0b0d12" strokeWidth="20" strokeDasharray="3 15" fill="none" vectorEffect="non-scaling-stroke" />
          <path d={d} stroke="#f7f8fc" strokeWidth="20" strokeDasharray="2 16" strokeDashoffset="-4" fill="none" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </svg>
  );
}

export function LogosSection() {
  const trilho = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const itens = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = trilho.current;
    const tela = palco.current;
    if (!el || !tela) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A rolagem dá o alvo; o desenho persegue o alvo com um pouco de inércia
    // (lerp), então a coluna desliza contínua em vez de andar aos trancos
    // com a roda do mouse. Só transform e opacity mudam: nada repinta.
    let quadro = 0;
    let alvo = 0;
    let atual = -1;
    let some = 0;

    const lerAlvo = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Percurso das logos: o trilho menos a tela presa e a tela do sumiço.
      const percurso = r.height - 2 * vh;
      const p = reduzido ? 0 : Math.max(0, Math.min(1, -r.top / percurso));
      some = reduzido ? 0 : Math.max(0, Math.min(1, (-r.top - percurso) / vh));
      alvo = p * (logos.length - 1);
    };

    const desenhar = (f: number) => {
      const gap = Math.min(window.innerHeight * 0.13, 120);
      itens.current.forEach((no, i) => {
        if (!no) return;
        const d = i - f;
        if (Math.abs(d) > 5) {
          if (no.style.opacity !== "0") no.style.opacity = "0";
          return;
        }
        const perto = Math.max(0, 1 - Math.abs(d));
        no.style.transform = `translate3d(-50%, calc(-50% + ${(d * gap).toFixed(1)}px), 0) scale(${(0.72 + perto * 0.5).toFixed(3)})`;
        no.style.opacity = Math.max(0, 1 - Math.abs(d) * 0.32).toFixed(3);
      });
      // Giro da hélice: meia volta por logo.
      tela.style.setProperty("--m2-helice", ((f * 0.5) % 1).toFixed(4));
      tela.style.setProperty("--m2-some", some.toFixed(3));
    };

    const passo = () => {
      quadro = 0;
      atual = atual < 0 ? alvo : atual + (alvo - atual) * 0.18;
      if (Math.abs(alvo - atual) < 0.002) atual = alvo;
      desenhar(atual);
      if (atual !== alvo) quadro = requestAnimationFrame(passo);
    };
    const agendar = () => {
      lerAlvo();
      if (!quadro) quadro = requestAnimationFrame(passo);
    };

    agendar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, []);

  return (
    <section
      className="m2-logos"
      aria-labelledby="m2-logos-title"
      ref={trilho}
      style={{ "--m2-logos-passos": logos.length * PASSO } as React.CSSProperties}
    >
      <div className="m2-logos__palco" ref={palco}>
        <h2 id="m2-logos-title" className="sr-only">
          Escritórios que confiam na Scale
        </h2>
        <p className="m2-logos__frase m2-logos__frase--esq" aria-hidden="true">
          Escritórios
          <br />
          que crescem
        </p>
        <p className="m2-logos__frase m2-logos__frase--dir" aria-hidden="true">
          e confiam
          <br />
          <span className="m2-grad">na Scale</span>
        </p>

        <div className="m2-helice m2-helice--esq">
          <Helice cores={["#0b1a4a", "#8ccfff"]} />
        </div>
        <div className="m2-helice m2-helice--dir">
          <Helice cores={["#dbe8ff", "#2340ff"]} />
        </div>

        <ul className="sr-only">
          {logos.map((logo) => (
            <li key={logo.src}>{logo.alt}</li>
          ))}
        </ul>
        <div className="m2-logos__coluna" aria-hidden="true">
          {logos.map((logo, i) => (
            <div
              className="m2-logos__item"
              key={logo.src}
              ref={(no) => {
                itens.current[i] = no;
              }}
            >
              <img src={logo.src} alt="" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
