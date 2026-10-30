"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Os cases desta LP são todos reais e já publicados nas outras LPs da Scale:
// - os prints de WhatsApp da /mktjuris (mesmos arquivos), no carrossel de
//   cards; o texto de cada card é a descrição do print, não uma citação
//   inventada;
// - os prints da /scale-advogados (11 a 15, cópias de
//   public/scale-advogados/assets e public/cases/virginio), com o texto
//   tirado do que o próprio print diz;
// - os depoimentos em vídeo da /scale-adv-v3 e os enviados para esta LP,
//   nos círculos.
// 05.png e 10.png ficam de fora pelos mesmos motivos da /mktjuris
// (repetido; dado sensível de terceiro).
const PRINTS = "/images/depoimentos-mktjuris";

type Card = { file: string; w: number; h: number; selo: string; texto: string; quem: string };

const cards: Card[] = [
  {
    file: "15.png",
    w: 1122,
    h: 1402,
    selo: "Previdenciário em 10 dias",
    texto: "Cinco contratos fechados nos primeiros 10 dias de campanha, entre eles um auxílio-acidente.",
    quem: "Virginio Advocacia",
  },
  {
    file: "04.png",
    w: 851,
    h: 1849,
    selo: "Mais de uma área crescendo",
    texto: "Seis contratos previdenciários e dois trabalhistas fechados no mesmo mês.",
    quem: "Escritório previdenciário",
  },
  {
    file: "14.webp",
    w: 512,
    h: 331,
    selo: "Contrato no 1º dia",
    texto: "Primeiro lead da campanha e já veio fechamento, com honorários iniciais pagos.",
    quem: "Escritório cliente",
  },
  {
    file: "13.webp",
    w: 715,
    h: 336,
    selo: "Resultado em 5 dias",
    texto: "Contrato de R$ 8.400 fechado com só 5 dias de campanha ativa.",
    quem: "Dra. Thalyta Celino",
  },
  {
    file: "11.webp",
    w: 486,
    h: 820,
    selo: "Honorários engatilhados",
    texto: "Cerca de R$ 300 mil em honorários engatilhados, com expectativa de mais nos próximos meses.",
    quem: "Miranda Advogados",
  },
  {
    file: "12.webp",
    w: 785,
    h: 506,
    selo: "Todos os leads engajaram",
    texto: "Dois contratos fechados, de R$ 5.750 e R$ 8.927, e os demais leads em tratativa.",
    quem: "Dra. Ester Souza",
  },
  {
    file: "03.png",
    w: 1245,
    h: 1263,
    selo: "Contratos assinados em sequência",
    texto: "21 leads fechados com contrato assinado em um mês e duas semanas de operação.",
    quem: "Bertoldi Advogados Associados",
  },
  {
    file: "07.png",
    w: 851,
    h: 1849,
    selo: "Honorário de alto valor",
    texto: "Contrato de R$ 144 mil fechado com um lead que chegou pelo Google.",
    quem: "RestituiIR",
  },
  {
    file: "02.png",
    w: 1942,
    h: 809,
    selo: "Previsibilidade todo mês",
    texto: "Seis contratos assinados na primeira quinzena e mais cinco na segunda.",
    quem: "Erika, Oliveira e Lima",
  },
  {
    file: "09.png",
    w: 851,
    h: 1849,
    selo: "Causas que valem a operação",
    texto: "Ação de cerca de R$ 105 mil que veio direto das campanhas.",
    quem: "Valentin Perin Advocacia",
  },
  {
    file: "01.png",
    w: 851,
    h: 1849,
    selo: "Contratos todo mês",
    texto: "Cinco contratos fechados no mês, comemorados no grupo com o time da Scale.",
    quem: "Monteiro Venturoti",
  },
  {
    file: "06.png",
    w: 1729,
    h: 910,
    selo: "Fechamento no mesmo dia",
    texto: "Contratos de R$ 4.800 e R$ 2.400 fechados no mesmo dia do primeiro contato.",
    quem: "Dra. Thalyta Celino",
  },
  {
    file: "08.png",
    w: 1183,
    h: 1181,
    selo: "Funil medido semana a semana",
    texto: "33 leads, 7 agendamentos e 4 fechamentos somando R$ 74.310 em uma semana.",
    quem: "Relatório semanal de cliente",
  },
];

type Pessoa = {
  id: string;
  nome: string;
  sobre: string;
  foto: string;
  /** Onde fica o rosto na foto, para o recorte redondo. */
  posicao: string;
  /** Zoom no rosto, para capas com texto ao lado da pessoa. */
  zoom?: { escala: number; origem: string };
  video?: string;
};

const pessoas: Pessoa[] = [
  {
    id: "bichara",
    nome: "Dr. Bichara",
    sobre: "Depoimento em vídeo",
    foto: "/scale-advogados/assets/capa-depoimento-bichara.webp",
    posicao: "50% 20%",
    zoom: { escala: 1.45, origem: "80% 30%" },
    video: "/scale-advogados/assets/bichara.mp4",
  },
  {
    id: "victor",
    nome: "Dr. Victor Miranda",
    sobre: "Depoimento em vídeo",
    foto: "/scale-advogados/assets/capa-drvitor-miranda.webp",
    posicao: "50% 20%",
    zoom: { escala: 1.45, origem: "88% 28%" },
    video: "/scale-advogados/assets/depoimento-vitor.mp4",
  },
  {
    id: "venturoti",
    nome: "Monteiro Venturoti",
    sobre: "Depoimento em vídeo",
    foto: "/images/scale-adv-v3/depoimento-venturoti-poster.webp",
    posicao: "55% 34%",
    video: "/scale-adv-v3/depoimento-venturoti.mp4",
  },
  {
    id: "cliente-4",
    nome: "Torres e D’mery Advocacia",
    sobre: "Depoimento em vídeo",
    foto: "/images/scale-adv-v3/depoimento-cliente-4-poster.webp",
    posicao: "50% 40%",
    video: "/scale-adv-v3/depoimento-cliente-4.mp4",
  },
  {
    id: "mariangela-abe",
    nome: "Mariangela Abe Advocacia",
    sobre: "Depoimento em vídeo",
    foto: "/images/scale-adv-v3/depoimento-mariangela-abe-poster.webp",
    posicao: "50% 32%",
    video: "/scale-adv-v3/depoimento-mariangela-abe.mp4",
  },
  {
    id: "previdenciarista-8-contratos",
    nome: "Advogada previden\u00adciarista",
    sobre: "Depoimento em vídeo",
    foto: "/images/scale-adv-v3/depoimento-previdenciarista-8-contratos-poster.webp",
    posicao: "50% 38%",
    video: "/scale-adv-v3/depoimento-previdenciarista-8-contratos.mp4",
  },
  {
    id: "advogada-bahia",
    nome: "Advogada na Bahia",
    sobre: "Depoimento em vídeo",
    foto: "/images/scale-adv-v3/depoimento-advogada-bahia-poster.webp",
    posicao: "50% 34%",
    video: "/scale-adv-v3/depoimento-advogada-bahia.mp4",
  },
];

// Junta as duas últimas palavras com espaço inseparável: nome que quebra
// linha não deixa uma palavra sozinha embaixo. Só no card de depoimento,
// que é largo; nos círculos estreitos o par colado estoura a coluna.
function semOrfa(texto: string) {
  return texto.replace(/ (\S+)$/, "\u00a0$1");
}

type Aberto = { tipo: "img"; card: Card } | { tipo: "video"; pessoa: Pessoa } | null;

function Estrelas() {
  return (
    <span className="mp-dep__estrelas" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
          <path d="m10 1.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

function Seta({ volta }: { volta?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={volta ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

function Modal({ aberto, fechar }: { aberto: Aberto; fechar: () => void }) {
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [aberto, fechar]);

  if (!aberto) return null;

  return (
    <div className="mp-modal" role="dialog" aria-modal="true" onClick={fechar}>
      <button type="button" className="mp-modal__fechar" onClick={fechar} aria-label="Fechar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <div className="mp-modal__conteudo" onClick={(e) => e.stopPropagation()}>
        {aberto.tipo === "img" ? (
          <Image
            src={`${PRINTS}/${aberto.card.file}`}
            alt={`${aberto.card.quem}: ${aberto.card.texto}`}
            width={aberto.card.w}
            height={aberto.card.h}
            quality={90}
            sizes="(min-width: 768px) 60vw, 92vw"
            className="mp-modal__img"
          />
        ) : (
          <video
            className="mp-modal__video"
            src={aberto.pessoa.video}
            poster={aberto.pessoa.foto}
            controls
            autoPlay
            playsInline
          />
        )}
      </div>
    </div>
  );
}

export function DepoimentosCarrossel() {
  const trilho = useRef<HTMLOListElement>(null);
  const [aberto, setAberto] = useState<Aberto>(null);
  const fechar = useCallback(() => setAberto(null), []);

  function andar(direcao: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const passo = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    const fim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (direcao === 1 && fim) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (direcao === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: passo * direcao, behavior: "smooth" });
  }

  return (
    <>
      <div className="mp-dep">
        <ol className="mp-dep__trilho" ref={trilho}>
          {cards.map((c, i) => (
            <li className={`mp-dep__card${i % 2 === 0 ? " mp-dep__card--azul" : ""}`} key={c.file}>
              <Estrelas />
              <p className="mp-dep__selo">{c.selo}</p>
              <p className="mp-dep__texto">{c.texto}</p>
              <div className="mp-dep__rodape">
                <span className="mp-dep__mini">
                  <Image
                    src={`${PRINTS}/${c.file}`}
                    alt=""
                    width={c.w}
                    height={c.h}
                    quality={70}
                    sizes="2.5rem"
                  />
                </span>
                <span className="mp-dep__quem">
                  <strong>{semOrfa(c.quem)}</strong>
                  <button type="button" onClick={() => setAberto({ tipo: "img", card: c })}>
                    Ver print da conversa
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ol>
        <button type="button" className="mp-dep__seta mp-dep__seta--volta" onClick={() => andar(-1)} aria-label="Depoimento anterior">
          <Seta volta />
        </button>
        <button type="button" className="mp-dep__seta" onClick={() => andar(1)} aria-label="Próximo depoimento">
          <Seta />
        </button>
      </div>
      <Modal aberto={aberto} fechar={fechar} />
    </>
  );
}

export function PessoasCirculos() {
  const [aberto, setAberto] = useState<Aberto>(null);
  const fechar = useCallback(() => setAberto(null), []);

  return (
    <>
      <p className="mp-pessoas__dica">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
        </svg>
        Clique em uma foto para assistir ao depoimento
      </p>
      <ul className="mp-pessoas">
        {pessoas.map((p, i) => {
          const foto = (
            <span className="mp-pessoas__foto">
              <Image
                src={p.foto}
                alt=""
                fill
                quality={85}
                sizes="(min-width: 768px) 8rem, 6rem"
                style={{
                  objectFit: "cover",
                  objectPosition: p.posicao,
                  ...(p.zoom && { transform: `scale(${p.zoom.escala})`, transformOrigin: p.zoom.origem }),
                }}
              />
              {p.video && (
                <span className="mp-pessoas__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
                  </svg>
                </span>
              )}
            </span>
          );
          return (
            <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
              {p.video ? (
                <button
                  type="button"
                  className="mp-pessoas__item"
                  onClick={() => setAberto({ tipo: "video", pessoa: p })}
                  aria-label={`Ver depoimento: ${p.nome}`}
                >
                  {foto}
                  <span className="mp-pessoas__nome">{p.nome}</span>
                  <span className={`mp-pessoas__sobre${p.sobre === "Depoimento em vídeo" ? " mp-pessoas__sobre--video" : ""}`}>{p.sobre}</span>
                </button>
              ) : (
                <div className="mp-pessoas__item">
                  {foto}
                  <span className="mp-pessoas__nome">{p.nome}</span>
                  <span className={`mp-pessoas__sobre${p.sobre === "Depoimento em vídeo" ? " mp-pessoas__sobre--video" : ""}`}>{p.sobre}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Modal aberto={aberto} fechar={fechar} />
    </>
  );
}
