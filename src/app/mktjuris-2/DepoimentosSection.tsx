"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import "./mktjuris-depoimentos.css";

// Prints de WhatsApp em três formatos (retrato de celular, paisagem, quase
// quadrado). A regra da seção é NUNCA cortar: a imagem sempre ocupa a
// largura do card na altura natural. Para o layout fechar organizado, os
// prints são agrupados por formato em duas linhas no desktop: os quatro
// retratos (mesma proporção, mesma altura) e, embaixo, quadrado | duas
// paisagens empilhadas | quadrado, cujas proporções somam a mesma altura.
// No mobile é um carrossel com snap, um print inteiro por vez.
const BASE = "/images/depoimentos-mktjuris";

type Print = { file: string; w: number; h: number; alt: string };

const retratos: Print[] = [
  { file: "01.png", w: 851, h: 1849, alt: "Grupo Scale Company / Venturoti Monteiro: cinco contratos fechados no mês" },
  { file: "04.png", w: 851, h: 1849, alt: "Cliente relata seis contratos previdenciários e dois trabalhistas fechados no mês" },
  { file: "07.png", w: 851, h: 1849, alt: "Grupo SC | RestituiIR: contrato de R$ 144 mil fechado com lead vindo do Google" },
  { file: "09.png", w: 851, h: 1849, alt: "Valentin Perin Advocacia: ação de cerca de R$ 105 mil vinda das campanhas" },
];

const quadradoEsq: Print = { file: "03.png", w: 1245, h: 1263, alt: "Bertoldi Advogados Associados: 21 leads fechados com contrato assinado em um mês e duas semanas" };
const paisagens: Print[] = [
  { file: "02.png", w: 1942, h: 809, alt: "Erika, Oliveira e Lima: seis contratos assinados na primeira quinzena e cinco na segunda" },
  { file: "06.png", w: 1729, h: 910, alt: "Dra. Thalyta Celino: contratos de R$ 4.800 e R$ 2.400, fechamento no mesmo dia do contato" },
];
const quadradoDir: Print = { file: "08.png", w: 1183, h: 1181, alt: "Relatório semanal: 33 leads, 7 agendamentos e 4 fechamentos somando R$ 74.310" };

// Fora da galeria de propósito:
// - 05.png repete o relatório da Erika que já está no 02.png, só em outro
//   enquadramento.
// - 10.png mostra nome completo e condição de saúde de clientes finais do
//   escritório (dado sensível de terceiros, LGPD). Só entra depois de borrar
//   nomes e diagnósticos.

// Ordem única para o lightbox e para o carrossel do mobile.
const prints: Print[] = [...retratos, quadradoEsq, ...paisagens, quadradoDir];

function Card({
  print,
  sizes,
  onOpen,
}: {
  print: Print;
  sizes: string;
  onOpen: (indice: number) => void;
}) {
  const indice = prints.indexOf(print);
  return (
    <button
      type="button"
      className="mj-dep__card"
      onClick={() => onOpen(indice)}
      aria-label={`Ampliar depoimento ${indice + 1} de ${prints.length}`}
    >
      <Image
        src={`${BASE}/${print.file}`}
        alt={print.alt}
        width={print.w}
        height={print.h}
        quality={90}
        sizes={sizes}
        className="mj-dep__img"
      />
    </button>
  );
}

export function DepoimentosSection() {
  const [aberto, setAberto] = useState<number | null>(null);

  const fechar = useCallback(() => setAberto(null), []);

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

  return (
    <section className="mj-dep" id="depoimentos" aria-labelledby="mj-dep-title">
      <div className="mj-dep__head">
        <h2 id="mj-dep-title" className="mj-dep__title">
          Escritórios que já trabalham com a Scale
        </h2>
        <p className="mj-dep__sub">
          Resultados enviados pelos próprios advogados no WhatsApp, como um contrato de R$ 144 mil
          e 21 contratos fechados em seis semanas. Toque em um print para ler de perto.
        </p>
      </div>

      <div className="mj-dep__layout">
        <div className="mj-dep__row mj-dep__row--retratos">
          {retratos.map((p) => (
            <Card key={p.file} print={p} onOpen={setAberto} sizes="(min-width: 1024px) 17rem, (min-width: 640px) 45vw, 82vw" />
          ))}
        </div>

        <div className="mj-dep__row mj-dep__row--mistos">
          <Card print={quadradoEsq} onOpen={setAberto} sizes="(min-width: 1024px) 23rem, (min-width: 640px) 45vw, 82vw" />
          <div className="mj-dep__pilha">
            {paisagens.map((p) => (
              <Card key={p.file} print={p} onOpen={setAberto} sizes="(min-width: 1024px) 23rem, (min-width: 640px) 90vw, 82vw" />
            ))}
          </div>
          <Card print={quadradoDir} onOpen={setAberto} sizes="(min-width: 1024px) 23rem, (min-width: 640px) 45vw, 82vw" />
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
            alt={atual.alt}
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
