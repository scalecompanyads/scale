"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// As duas ilustrações do "Gargalo", feitas no código em vez de imagem:
// - JornadaPerdida (cenário comum): a linha do lead avança de anúncio a
//   perdido, uma parada por vez, e a espera de 2h gira a ampulheta;
// - PecasScale (proposta da Scale): as cinco frentes entram e se encaixam,
//   a IA aparece no centro e liga todas elas.
// Ambas rodam em loop só enquanto estão na tela; com movimento reduzido,
// mostram o quadro final parado. Estilos em scale-adv-v3.css ("Gargalo
// animado").

const MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)";
const SAIDA = 450;

function assinarMovimento(aviso: () => void) {
  const mq = window.matchMedia(MOVIMENTO_REDUZIDO);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
}

/** Avança `passo` de 0 até tempos.length (esperando tempos[i] antes de cada
 *  passo), segura o quadro final, some e recomeça. `tempos` precisa ser
 *  constante de módulo (é dependência do efeito). */
function useRoteiro(tempos: readonly number[], pausaFinal: number) {
  const raiz = useRef<HTMLDivElement>(null);
  const [passo, setPasso] = useState(0);
  const [saindo, setSaindo] = useState(false);
  const [ativo, setAtivo] = useState(false);
  const estatico = useSyncExternalStore(
    assinarMovimento,
    () => window.matchMedia(MOVIMENTO_REDUZIDO).matches,
    () => false,
  );

  useEffect(() => {
    if (estatico) return;
    const el = raiz.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setAtivo(e.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [estatico]);

  useEffect(() => {
    if (!ativo || estatico) return;
    let cancelado = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const esperar = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });

    (async () => {
      while (!cancelado) {
        setSaindo(false);
        setPasso(0);
        for (let i = 0; i < tempos.length; i++) {
          await esperar(tempos[i]);
          if (cancelado) return;
          setPasso(i + 1);
        }
        await esperar(pausaFinal);
        if (cancelado) return;
        setSaindo(true);
        await esperar(SAIDA);
      }
    })();

    return () => {
      cancelado = true;
      timers.forEach(clearTimeout);
    };
  }, [ativo, estatico, tempos, pausaFinal]);

  const atual = estatico ? tempos.length : passo;
  // No passo 0 tudo volta ao começo sem transição (por baixo do fade).
  const classes = `${saindo ? " is-saindo" : ""}${atual === 0 ? " is-zerado" : ""}`;
  return { raiz, passo: atual, classes };
}

/* --- Cenário comum: a jornada do lead que se perde ------------------------- */

const VERMELHO = "#ff5b57";
const VERMELHO_ESCURO = "#a8403d";
const FUNDO_NO = "#1b1b1b";

// `dx`: onde a etiqueta começa, relativo ao centro (padrão: à direita, 28).
type Parada = { x: number; y: number; rotulo?: string; largura?: number; dx?: number };

// Coordenadas no viewBox 1000 × 750 (o quadro é 4:3).
const paradas: Parada[] = [
  { x: 110, y: 330, rotulo: "Anúncio", largura: 150 },
  { x: 305, y: 405, rotulo: "Lead", largura: 96 },
  { x: 500, y: 345, rotulo: "2h", largura: 70 },
  { x: 695, y: 418 },
  { x: 885, y: 395, rotulo: "Perdido", largura: 148, dx: -40 },
];

const INICIO = { x: -20, y: 318 };
const FIM = { x: 1020, y: 372 };

// Curva suave passando por todas as paradas (tangente horizontal em cada uma).
const pontos = [INICIO, ...paradas, FIM];
const trilha = pontos
  .map((p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`;
    const a = pontos[i - 1];
    const meio = (p.x - a.x) / 2;
    return `C${a.x + meio} ${a.y} ${p.x - meio} ${p.y} ${p.x} ${p.y}`;
  })
  .join(" ");

// Fração da trilha até cada parada. A curva é quase horizontal, então o x
// basta: a parada aparece quando a linha chega nela.
const fracao = (x: number) => (x - INICIO.x) / (FIM.x - INICIO.x);

// Espera antes de cada parada; a de "irritado" demora mais (as 2h de espera).
const TEMPOS_JORNADA = [500, 1050, 1050, 1800, 1300] as const;

function IconeParada({ i }: { i: number }) {
  switch (i) {
    case 0: // anúncio
      return (
        <g fill={VERMELHO}>
          <path d="M16 40h12l32-18v56L28 60H16a4 4 0 0 1-4-4V44a4 4 0 0 1 4-4z" />
          <path d="M30 62l6 20h12l-5-20z" />
          <path d="M70 34l9-8M72 50h12M70 66l9 8" stroke={VERMELHO} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 1: // lead novo
      return (
        <g fill={VERMELHO}>
          <circle cx="42" cy="30" r="16" />
          <path d="M12 84c0-20 13-32 30-32s30 12 30 32z" />
          <circle cx="72" cy="72" r="17" stroke={FUNDO_NO} strokeWidth="6" />
          <path d="M72 63v18M63 72h18" stroke={FUNDO_NO} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 2: // espera
      return (
        <g className="sv3-jornada__ampulheta" fill={VERMELHO}>
          <rect x="22" y="10" width="56" height="10" rx="4" />
          <rect x="22" y="80" width="56" height="10" rx="4" />
          <path d="M30 20h40c0 18-14 23-14 30s14 12 14 30H30c0-18 14-23 14-30S30 38 30 20z" />
          <path d="M40 30h20c-2 6-10 8-10 12c0-4-8-6-10-12z" fill={FUNDO_NO} opacity="0.55" />
        </g>
      );
    case 3: // cliente irritado
      return (
        <g fill={VERMELHO}>
          <g className="sv3-jornada__irritado">
            <circle cx="42" cy="40" r="17" />
            <path d="M10 90c0-20 14-32 32-32s32 12 32 32z" />
          </g>
          <g className="sv3-jornada__raios" fill="none" stroke={VERMELHO} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M66 10l9 8-9 4 9 8" />
            <path d="M80 34l9 3-7 5 9 3" />
          </g>
        </g>
      );
    default: // perdido
      return (
        <g>
          <g fill={VERMELHO_ESCURO}>
            <circle cx="40" cy="34" r="17" />
            <path d="M8 86c0-20 14-32 32-32s32 12 32 32z" />
          </g>
          <path
            className="sv3-jornada__x"
            d="M64 60l22 22M86 60L64 82"
            stroke={VERMELHO}
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

export function JornadaPerdida() {
  const { raiz, passo, classes } = useRoteiro(TEMPOS_JORNADA, 2800);
  const alcance = passo === 0 ? 0 : fracao(paradas[passo - 1].x);

  return (
    <div
      className={`sv3-jornada${classes}`}
      ref={raiz}
      role="img"
      aria-label="Jornada do lead sem estrutura: anúncio, lead, duas horas de espera, cliente irritado e lead perdido"
    >
      <svg viewBox="0 0 1000 750" aria-hidden="true">
        <path
          className="sv3-jornada__trilha"
          d={trilha}
          pathLength={1}
          style={{ strokeDashoffset: 1 - alcance }}
        />
        {paradas.map((p, i) => (
          <g key={i} className={`sv3-jornada__parada${passo > i ? " is-on" : ""}`} transform={`translate(${p.x} ${p.y})`}>
            <g className="sv3-jornada__no">
              <circle r="70" fill={FUNDO_NO} />
              <g transform="translate(-36 -36) scale(0.72)">
                <IconeParada i={i} />
              </g>
            </g>
            {p.rotulo ? (
              // A posição fica no <g> de fora: o transform do CSS (entrada)
              // substituiria o atributo se os dois estivessem no mesmo <g>.
              <g transform={`translate(${p.dx ?? 28} -98)`}>
                <g className="sv3-jornada__rotulo">
                  <rect width={p.largura} height="50" rx="25" />
                  <text x={(p.largura ?? 0) / 2} y="34" textAnchor="middle">
                    {p.rotulo}
                  </text>
                </g>
              </g>
            ) : null}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* --- Proposta da Scale: as frentes se encaixam em volta da IA -------------- */

type Peca = { nome: string[]; icone: React.ReactNode };

const pecas: Peca[] = [
  {
    nome: ["Campanha"],
    icone: (
      <>
        <path d="M3 10.5v3a1 1 0 0 0 1 1h3l6 4v-13l-6 4H4a1 1 0 0 0-1 1z" fill="currentColor" />
        <path d="M7.5 15l1.4 4.5h2.4l-1-4.5" fill="currentColor" />
        <path d="M16.5 9.5a3.5 3.5 0 0 1 0 5M19 7a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  {
    nome: ["CRM"],
    icone: (
      <>
        <circle cx="7.5" cy="9" r="3" fill="currentColor" />
        <path d="M2.5 18.5a5 5 0 0 1 10 0z" fill="currentColor" />
        <path d="M15 8h6M15 12h6M15 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    nome: ["Atendimento", "inicial"],
    icone: (
      <>
        <path d="M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10l-5 4v-4H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z" fill="currentColor" />
        <circle cx="8" cy="10.5" r="1.3" fill="#3a43e3" />
        <circle cx="12" cy="10.5" r="1.3" fill="#3a43e3" />
        <circle cx="16" cy="10.5" r="1.3" fill="#3a43e3" />
      </>
    ),
  },
  {
    nome: ["Acompanhamento"],
    icone: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 11a7.5 7.5 0 0 1 13-4.2L19.5 9" />
        <path d="M19.5 4.5V9H15" />
        <path d="M19.5 13a7.5 7.5 0 0 1-13 4.2L4.5 15" />
        <path d="M4.5 19.5V15H9" />
      </g>
    ),
  },
  {
    nome: ["Treinamento", "comercial"],
    icone: (
      <>
        <rect x="10" y="3.5" width="11" height="8" rx="1" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <circle cx="6" cy="10" r="2.6" fill="currentColor" />
        <path d="M1.5 20a4.5 4.5 0 0 1 9 0z" fill="currentColor" />
        <circle cx="13.5" cy="14" r="2.3" fill="currentColor" />
        <path d="M9.8 21a3.7 3.7 0 0 1 7.4 0z" fill="currentColor" />
      </>
    ),
  },
];

// Fios da IA (centro, 50 × 37,5 no viewBox 100 × 75) até a borda de cada
// peça; mesmas coordenadas, em cqw, das posições no CSS.
const fios = [
  "M50 37.5C30 37.5 17.5 34 17.5 24",
  "M50 37.5V24",
  "M50 37.5C70 37.5 82.5 34 82.5 24",
  "M50 37.5C38 37.5 30.5 42 30.5 51",
  "M50 37.5C62 37.5 69.5 42 69.5 51",
];

// Encaixes entre peças vizinhas: [peça da esquerda, peça da direita].
const encaixes: [number, number][] = [
  [0, 1],
  [1, 2],
  [3, 4],
];

// Passos 1–5: entra cada peça. 6: a IA aparece. 7: os fios ligam tudo.
const TEMPOS_PECAS = [400, 420, 420, 420, 420, 750, 550] as const;
const PASSO_IA = 6;
const PASSO_FIOS = 7;

export function PecasScale() {
  const { raiz, passo, classes } = useRoteiro(TEMPOS_PECAS, 4200);
  const ligado = passo >= PASSO_FIOS;

  return (
    <div
      className={`sv3-pecas${classes}${ligado ? " is-ligado" : ""}`}
      ref={raiz}
      role="img"
      aria-label="Campanha, CRM, atendimento inicial, acompanhamento e treinamento comercial encaixados como peças de um quebra-cabeça, todos conectados pela inteligência artificial no centro"
    >
      <svg className="sv3-pecas__fios" viewBox="0 0 100 75" aria-hidden="true">
        {fios.map((d, i) => (
          <g key={i}>
            <path className="sv3-pecas__fio" d={d} pathLength={1} />
            <path className="sv3-pecas__pulso" d={d} pathLength={1} style={{ animationDelay: `${i * 0.28}s` }} />
          </g>
        ))}
      </svg>

      {encaixes.map(([a, b]) => (
        <span
          key={`${a}-${b}`}
          className={`sv3-pecas__encaixe sv3-pecas__encaixe--${a}${passo > b ? " is-on" : ""}`}
          aria-hidden="true"
        />
      ))}

      {pecas.map((p, i) => (
        <div key={i} className={`sv3-peca sv3-peca--${i}${passo > i ? " is-on" : ""}`} aria-hidden="true">
          <span className="sv3-peca__icone">
            <svg viewBox="0 0 24 24">{p.icone}</svg>
          </span>
          <span className="sv3-peca__nome">
            {p.nome.map((linha) => (
              <span key={linha}>{linha}</span>
            ))}
          </span>
        </div>
      ))}

      <div className={`sv3-pecas__ia${passo >= PASSO_IA ? " is-on" : ""}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="sv3-pecas__brilho">
          <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" fill="currentColor" />
        </svg>
        IA
      </div>
    </div>
  );
}
