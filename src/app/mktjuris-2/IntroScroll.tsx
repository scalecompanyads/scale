"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Abertura da /mktjuris-2 (referência: varsity.vc). Uma tela só, presa
// (sticky), em que tudo é função do quanto a pessoa já rolou (p, de 0 a 1):
//
//   0.00  foto em tela cheia com a grade de fios e a
//         frase de abertura;
//   0.03  a foto escurece e três células da grade se enchem de cor;
//   0.12  a foto some, o fundo fica cinza e os blocos se soltam das células;
//   0.42  os blocos já encolheram até virar etiquetas, o fundo chegou ao
//         branco e as outras etiquetas apareceram;
//   0.45  a frase grande entra linha a linha, de dentro de uma máscara, e
//         troca a cada trecho até "tudo gerenciado pela Scale". Esta
//         abertura é a hero da página.
//
// Os blocos são as próprias etiquetas: o JS interpola o retângulo de cada
// uma, da célula da grade até o tamanho natural da etiqueta.
const FASE = {
  escurece: [0.03, 0.12],
  someFoto: [0.12, 0.22],
  morfo: [0.12, 0.42],
  clareia: [0.22, 0.45],
  falas: 0.45,
} as const;

const falas = [
  { pre: "Seu", destaque: "marketing" },
  { pre: "Seu", destaque: "comercial" },
  { pre: "Seu", destaque: "operacional" },
  { pre: "Suas", destaque: "vendas" },
  { pre: "Tudo gerenciado", destaque: "pela Scale" },
];

type Etiqueta = {
  texto: string;
  x: number; // centro, % da largura
  y: number; // topo, % da altura
  tom: "gelo" | "ceu" | "royal" | "marinho";
  // Posição no celular (mesma regra de x e y). No celular a referência é
  // bagunçada de propósito: mais etiquetas, nomes repetidos e algumas
  // cortadas na borda. Sem `m`, a etiqueta some abaixo de 1024px.
  m?: [number, number];
  // Só no celular: as extras que fazem a nuvem ficar mais cheia.
  soCelular?: boolean;
  // Só aparece quando a cena "se afasta", depois da última fala (desktop).
  extra?: boolean;
  // Célula da grade 3x2 de onde o bloco nasce: [coluna, linha]. Só três
  // etiquetas nascem de células.
  celula?: [number, number];
};

// No desktop as etiquetas ficam só na faixa de cima (até ~24%) e na de
// baixo (a partir de ~76%): a fala do centro chega a ocupar quase a largura
// inteira ("TUDO GERENCIADO") e cobriria qualquer etiqueta na faixa do meio.
const etiquetas: Etiqueta[] = [
  { texto: "Marketing jurídico", x: 8, y: 10, tom: "gelo", m: [22, 9] },
  { texto: "Tráfego pago", x: 26, y: 4, tom: "ceu", m: [74, 13] },
  { texto: "Atendimento com IA", x: 47, y: 12, tom: "royal", m: [62, 24], celula: [1, 0] },
  { texto: "Clone digital", x: 70, y: 6, tom: "marinho", m: [16, 31] },
  { texto: "CRM", x: 91, y: 14, tom: "ceu", m: [102, 36] },
  { texto: "Contratos", x: 16, y: 21, tom: "ceu", m: [34, 39], celula: [0, 1] },
  { texto: "Honorários", x: 84, y: 22, tom: "gelo", m: [78, 63], celula: [2, 1] },
  { texto: "WhatsApp", x: 10, y: 80, tom: "marinho", m: [4, 69] },
  { texto: "Agenda", x: 82, y: 77, tom: "royal", m: [24, 62] },
  { texto: "Consultas", x: 25, y: 91, tom: "gelo", m: [76, 73] },
  { texto: "Google Ads", x: 44, y: 85, tom: "ceu", m: [30, 81] },
  { texto: "Triagem", x: 64, y: 92, tom: "royal", m: [72, 87] },
  { texto: "Clientes", x: 0, y: 0, tom: "royal", m: [48, 3], soCelular: true },
  { texto: "Leads", x: 0, y: 0, tom: "ceu", m: [100, 28], soCelular: true },
  { texto: "Contratos", x: 0, y: 0, tom: "marinho", m: [-2, 21], soCelular: true },
  { texto: "IA", x: 0, y: 0, tom: "royal", m: [12, 92], soCelular: true },
  { texto: "Instagram", x: 0, y: 0, tom: "gelo", m: [48, 97], soCelular: true },
  { texto: "Leads", x: 5, y: 44, tom: "gelo", extra: true },
  { texto: "Clientes", x: 95, y: 54, tom: "royal", extra: true },
  { texto: "Escritório", x: 58, y: 1, tom: "marinho", extra: true },
  { texto: "Resultados", x: 36, y: 97, tom: "ceu", extra: true },
  { texto: "Processos", x: 3, y: 73, tom: "royal", extra: true },
  { texto: "Crescimento", x: 78, y: 97, tom: "gelo", extra: true },
  { texto: "OAB 205/2021", x: 92, y: 88, tom: "marinho", m: [100, 93] },
];

// Ordem em que as etiquetas sem célula aparecem durante a transição.
const soltas = etiquetas.filter((e) => !e.celula && !e.extra);

function faixa(p: number, [a, b]: readonly [number, number]) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

function suave(t: number) {
  return t * t * (3 - 2 * t);
}

export function IntroScroll() {
  // O trilho é a parte que prende a tela; a barra do topo fica acima dele,
  // no fluxo, então a primeira rolada só tira a barra, e a animação começa
  // quando o trilho encosta no topo (p = 0).
  const trilho = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const blocos = useRef<(HTMLLIElement | null)[]>([]);
  const [ativa, setAtiva] = useState(-1);

  useEffect(() => {
    const el = trilho.current;
    const tela = palco.current;
    if (!el || !tela) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Medidas que não mudam com o scroll (tamanho da tela e de cada
    // etiqueta) são lidas só ao montar e ao redimensionar. Ler offsetWidth no
    // meio do laço, depois de mexer na etiqueta anterior, obrigava o
    // navegador a refazer o layout da página a cada etiqueta, a cada quadro:
    // era isso que travava a rolagem no celular.
    let W = 0;
    let H = 0;
    let tamanhos: { tw: number; th: number }[] = [];
    const lerMedidas = () => {
      W = tela.clientWidth;
      H = tela.clientHeight;
      tamanhos = etiquetas.map((_, i) => {
        const texto = blocos.current[i]?.firstElementChild as HTMLElement | null;
        return { tw: (texto?.offsetWidth ?? 60) + 20, th: (texto?.offsetHeight ?? 16) + 10 };
      });
      // Etiqueta que não nasce de célula tem tamanho fixo: vai uma vez só.
      etiquetas.forEach((e, i) => {
        const no = blocos.current[i];
        if (!no || e.celula) return;
        no.style.width = `${tamanhos[i].tw}px`;
        no.style.height = `${tamanhos[i].th}px`;
      });
    };

    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Depois da última fala, duas telas a mais com a tela presa: na
      // primeira a cena "se afasta" (--m2-afasta: a fala encolhe e desfoca,
      // as etiquetas se espalham e surgem as extras); na segunda a dobra das
      // logos sobe por cima (--m2-cobre; margem negativa no CSS dela).
      const percurso = r.height - 3 * vh;
      const p = reduzido ? 1 : percurso > 0 ? Math.max(0, Math.min(1, -r.top / percurso)) : 0;
      const afasta = reduzido ? 0 : Math.max(0, Math.min(1, (-r.top - percurso) / vh));
      const cobre = reduzido ? 0 : Math.max(0, Math.min(1, (-r.top - percurso - vh) / vh));
      const espalha = 1 + suave(afasta) * 0.45;

      const celular = W < 1024;
      const colunas = 3;
      const linhas = 2;

      // Fundo: preto atrás da foto, cinza quando ela some, branco no fim.
      const cinza = 107 * suave(faixa(p, FASE.someFoto));
      const luz = cinza + (255 - cinza) * suave(faixa(p, FASE.clareia));
      tela.style.setProperty("--m2-fundo", `rgb(${luz}, ${luz}, ${luz})`);
      tela.style.setProperty("--m2-escuro", suave(faixa(p, FASE.escurece)).toFixed(3));
      tela.style.setProperty("--m2-foto", (1 - suave(faixa(p, FASE.someFoto))).toFixed(3));
      tela.style.setProperty("--m2-afasta", suave(afasta).toFixed(3));
      tela.style.setProperty("--m2-cobre", cobre.toFixed(3));

      const morfo = suave(faixa(p, FASE.morfo));
      const cor = suave(faixa(p, FASE.escurece));
      const rotulo = suave(faixa(p, [0.22, 0.32]));

      etiquetas.forEach((e, i) => {
        const no = blocos.current[i];
        if (!no) return;
        const { tw, th } = tamanhos[i];
        const [px, py] = celular && e.m ? e.m : [e.x, e.y];
        // No desktop nunca sai da tela (presa a 12px das bordas); no celular
        // pode cortar na borda, como na referência.
        const cx = (px / 100) * W - tw / 2;
        const ax = celular ? cx : Math.max(12, Math.min(W - tw - 12, cx));
        const ay = Math.min(H - th - 12, (py / 100) * H);
        // Ao se afastar, cada etiqueta foge do centro da tela.
        const alvo = {
          x: W / 2 + (ax + tw / 2 - W / 2) * espalha - tw / 2,
          y: H / 2 + (ay + th / 2 - H / 2) * espalha - th / 2,
          w: tw,
          h: th,
        };

        if (e.celula) {
          const [c, l] = e.celula;
          const cel = { x: (c * W) / colunas, y: (l * H) / linhas, w: W / colunas, h: H / linhas };
          const x = cel.x + (alvo.x - cel.x) * morfo;
          const y = cel.y + (alvo.y - cel.y) * morfo;
          const w = cel.w + (alvo.w - cel.w) * morfo;
          const h = cel.h + (alvo.h - cel.h) * morfo;
          no.style.transform = `translate(${x}px, ${y}px)`;
          no.style.width = `${w}px`;
          no.style.height = `${h}px`;
          no.style.opacity = cor.toFixed(3);
          no.style.setProperty("--m2-rotulo", rotulo.toFixed(3));
        } else if (e.extra) {
          const t = suave(faixa(afasta, [0.15, 0.7]));
          no.style.transform = `translate3d(${alvo.x}px, ${alvo.y}px, 0)`;
          no.style.opacity = t.toFixed(3);
        } else {
          const ordem = soltas.indexOf(e);
          const inicio = 0.2 + (ordem / soltas.length) * 0.22;
          const t = suave(faixa(p, [inicio, inicio + 0.06]));
          no.style.transform = `translate3d(${alvo.x}px, ${alvo.y + (1 - t) * 24}px, 0)`;
          no.style.opacity = t.toFixed(3);
        }
      });

      const fala = p < FASE.falas ? -1 : Math.min(falas.length - 1, Math.floor(((p - FASE.falas) / (1 - FASE.falas)) * falas.length));
      setAtiva(fala);
    };
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    const redimensionar = () => {
      lerMedidas();
      agendar();
    };

    lerMedidas();
    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", redimensionar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", redimensionar);
    };
  }, []);

  return (
    <div className="m2-abertura">
      {/* Barra do topo: no fluxo, sobe e some na primeira rolada. */}
      <header className="m2-abertura__topo">
        <Image
          src="/images/scale-logo-about.png"
          alt="Scale Company"
          width={150}
          height={47}
          loading="eager"
          className="m2-abertura__logo"
        />
        <a href="#formulario" className="m2-abertura__contato">
          Contato
        </a>
      </header>

      <div className="m2-abertura__trilho" ref={trilho}>
      <section className="m2-abertura__palco" ref={palco} aria-labelledby="m2-abertura-title">
        <div className="m2-abertura__foto" aria-hidden="true">
          {/* Mesma foto da hero da home. É o LCP da página. */}
          <Image
            src="/images/hero-home-bg.png"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="m2-abertura__img"
          />
        </div>

        <div className="m2-abertura__grade" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} />
          ))}
        </div>

        <div className="m2-abertura__inicio">
          <h1 id="m2-abertura-title" className="m2-abertura__frase">
            {/* Quebra fixa em quatro linhas curtas, como na referência. */}
            Seu escritório
            <br />
            com uma máquina
            <br />
            previsível de
            <br />
            <span className="m2-grad">novos contratos.</span>
          </h1>
          <p className="m2-abertura__rolar" aria-hidden="true">
            <span className="m2-abertura__mouse">
              <i />
            </span>
            Role para baixo
          </p>
        </div>

        <ul className="m2-abertura__etiquetas" aria-hidden="true">
          {etiquetas.map((e, i) => (
            <li
              // Há nomes repetidos de propósito (celular x desktop): a
              // chave é a posição na lista, que não muda.
              key={i}
              ref={(no) => {
                blocos.current[i] = no;
              }}
              className={`m2-etiqueta m2-etiqueta--${e.tom}${e.m ? "" : " m2-etiqueta--so-desktop"}${e.soCelular ? " m2-etiqueta--so-celular" : ""}`}
            >
              <span>{e.texto}</span>
            </li>
          ))}
        </ul>

        <ol className="m2-abertura__falas">
          {falas.map((f, i) => (
            <li
              key={f.destaque}
              className={`m2-fala${i === ativa ? " is-ativa" : ""}${i < ativa ? " is-passada" : ""}`}
              aria-current={i === ativa ? "step" : undefined}
            >
              <span className="m2-fala__linha">
                <span>{f.pre}</span>
              </span>
              <span className="m2-fala__linha">
                <span className={i === falas.length - 1 ? "m2-grad" : undefined}>{f.destaque}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      </div>
    </div>
  );
}
