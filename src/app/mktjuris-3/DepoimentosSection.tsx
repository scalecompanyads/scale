"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import "./mktjuris-depoimentos.css";

// Prints de WhatsApp, um por vez: um palco de tamanho fixo à esquerda, com o
// print inteiro e centralizado (nunca cortado: retrato, quadrado e paisagem
// cabem pelo object-fit: contain), e à direita quem é o cliente, o resultado,
// o contador e as setas. Os prints ficam empilhados no palco e trocam por
// opacidade, então a troca é um fade e o palco não muda de tamanho. No
// celular dá para arrastar com o dedo. Clique no print abre o lightbox.
const BASE = "/images/depoimentos-mktjuris";

type Print = { file: string; w: number; h: number; nome: string; resultado: string };

// Fora da galeria de propósito:
// - 05.png repete o relatório da Erika que já está no 02.png, só em outro
//   enquadramento.
// - 10.png mostra nome completo e condição de saúde de clientes finais do
//   escritório (dado sensível de terceiros, LGPD). Só entra depois de borrar
//   nomes e diagnósticos.
const prints: Print[] = [
  { file: "01.png", w: 851, h: 1849, nome: "Venturoti Monteiro", resultado: "Cinco contratos fechados no mês." },
  { file: "03.png", w: 1245, h: 1263, nome: "Bertoldi Advogados Associados", resultado: "21 leads fechados com contrato assinado em um mês e duas semanas." },
  { file: "07.png", w: 851, h: 1849, nome: "RestituiIR", resultado: "Contrato de R$ 144 mil fechado com um lead vindo do Google." },
  { file: "02.png", w: 1942, h: 809, nome: "Erika, Oliveira e Lima", resultado: "Seis contratos assinados na primeira quinzena e cinco na segunda." },
  { file: "09.png", w: 851, h: 1849, nome: "Valentin Perin Advocacia", resultado: "Ação de cerca de R$ 105 mil vinda das campanhas." },
  { file: "08.png", w: 1183, h: 1181, nome: "Relatório semanal de cliente", resultado: "33 leads, 7 agendamentos e 4 fechamentos somando R$ 74.310." },
  { file: "04.png", w: 851, h: 1849, nome: "Escritório cliente", resultado: "Seis contratos previdenciários e dois trabalhistas fechados no mês." },
  { file: "06.png", w: 1729, h: 910, nome: "Dra. Thalyta Celino", resultado: "Contratos de R$ 4.800 e R$ 2.400, fechados no mesmo dia do contato." },
];

const altDe = (p: Print) => `${p.nome}: ${p.resultado}`;

function Seta({ direcao, onClick }: { direcao: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      className="mj-dep__seta"
      onClick={onClick}
      aria-label={direcao === 1 ? "Próximo depoimento" : "Depoimento anterior"}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direcao === 1 ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
      </svg>
    </button>
  );
}

export function DepoimentosSection() {
  const [ativo, setAtivo] = useState(0);
  const [aberto, setAberto] = useState<number | null>(null);
  const toqueX = useRef<number | null>(null);

  const fechar = useCallback(() => setAberto(null), []);
  // Circular: depois do último volta ao primeiro.
  const ir = useCallback(
    (passo: 1 | -1) => setAtivo((i) => (i + passo + prints.length) % prints.length),
    [],
  );

  useEffect(() => {
    if (aberto === null) return;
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

  const atual = aberto === null ? null : prints[aberto];
  const print = prints[ativo];

  return (
    <section className="mj-dep" id="depoimentos" aria-labelledby="mj-dep-title">
      <div className="mj-dep__head">
        <h2 id="mj-dep-title" className="mj-dep__title">
          Resultados reais, direto do WhatsApp de quem já roda a máquina.
        </h2>
        <p className="mj-dep__sub">
          Contratos assinados, relatórios de fechamento e agendas cheias, contados por quem vive
          isso todo dia. Toque em um print para ler de perto.
        </p>
      </div>

      <div className="mj-dep__show" aria-roledescription="carrossel" aria-label="Prints de depoimentos de clientes">
        <div
          className="mj-dep__palco"
          onTouchStart={(e) => {
            toqueX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (toqueX.current === null) return;
            const dx = e.changedTouches[0].clientX - toqueX.current;
            toqueX.current = null;
            if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
          }}
        >
          {prints.map((p, i) => (
            <button
              type="button"
              key={p.file}
              className={`mj-dep__slide${i === ativo ? " is-ativo" : ""}`}
              onClick={() => setAberto(i)}
              aria-label={`Ampliar depoimento ${i + 1} de ${prints.length}`}
              aria-hidden={i !== ativo}
              tabIndex={i === ativo ? 0 : -1}
            >
              <Image
                src={`${BASE}/${p.file}`}
                alt={altDe(p)}
                width={p.w}
                height={p.h}
                quality={90}
                // Palco de até 40rem de largura por 32rem de altura.
                sizes="(min-width: 1024px) 40rem, 92vw"
                className="mj-dep__img"
              />
            </button>
          ))}
        </div>

        <div className="mj-dep__info">
          <p className="mj-dep__contador" aria-hidden="true">
            <strong>{String(ativo + 1).padStart(2, "0")}</strong> / {String(prints.length).padStart(2, "0")}
          </p>
          <div className="mj-dep__legenda" aria-live="polite">
            <p className="mj-dep__nome">{print.nome}</p>
            <p className="mj-dep__resultado">{print.resultado}</p>
          </div>

          <div className="mj-dep__nav">
            <Seta direcao={-1} onClick={() => ir(-1)} />
            <Seta direcao={1} onClick={() => ir(1)} />
          </div>

          <ol className="mj-dep__dots">
            {prints.map((p, i) => (
              <li key={p.file}>
                <button
                  type="button"
                  className={`mj-dep__dot${i === ativo ? " is-ativo" : ""}`}
                  onClick={() => setAtivo(i)}
                  aria-label={`Ir para o depoimento ${i + 1}`}
                  aria-current={i === ativo}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mj-dep__cta">
        <a href="#formulario" className="mj-btn">
          Quero resultados assim
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>

      {atual ? (
        <div
          className="mj-dep__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Depoimento ampliado"
          onClick={fechar}
        >
          <button
            type="button"
            className="mj-dep__close"
            onClick={fechar}
            aria-label="Fechar"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <Image
            src={`${BASE}/${atual.file}`}
            alt={altDe(atual)}
            width={atual.w}
            height={atual.h}
            quality={90}
            sizes="100vw"
            className="mj-dep__zoom"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </section>
  );
}
