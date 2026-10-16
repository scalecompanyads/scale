"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ComercialAnimacao } from "./ComercialAnimacao";
import { CrmAnimacao } from "./CrmAnimacao";
import { IaAnimacao } from "./IaAnimacao";
import { Placeholder } from "./Placeholder";
import { TrafegoAnimacao } from "./TrafegoAnimacao";

// As seis frentes em slides laterais: a dobra prende a tela (sticky) e o
// scroll vertical passa um slide de cada vez para o lado. Cada slide tem a
// mídia grande e o texto, com o botão para o formulário. A mídia é uma das
// animações feitas aqui (SVG + CSS: *Animacao.tsx), a foto do mosaico de
// criativos ou o vídeo real do clone.
// O trilho tem pouco mais de meia tela por slide (ver o CSS); o slide ativo sai da fração já
// rolada dele, e a troca é uma transição (não acompanha o dedo), para cada
// slide entrar inteiro. Só o vídeo do slide ativo toca.
//
// Com movimento reduzido o CSS desfaz o sticky e empilha os slides.
// Vídeos em public/mktjurisv2/.
const BASE = "/mktjurisv2";

type Frente = {
  titulo: string;
  // O que importa vai em <strong> (realçado no CSS, .m2-slide__desc strong).
  texto: React.ReactNode;
  video?: string;
  // Foto no lugar do vídeo (caminho em public/).
  imagem?: string;
  // Animação feita aqui; remonta quando o slide entra, para começar do zero.
  Animacao?: () => React.JSX.Element;
  cta: string;
  clone?: boolean;
  placeholder?: string;
};

const frentes: Frente[] = [
  {
    titulo: "Marketing jurídico",
    texto: (
      <>
        Posicionamento, criativos e <strong>landing pages escritos para a sua área de atuação</strong>,
        dentro das <strong>regras da OAB</strong>.
      </>
    ),
    // Mosaico de criativos e landing page da /scale-adv-v3 (pilar 02,
    // "Comunicação"): mesmo arquivo, não uma cópia.
    imagem: "/images/scale-adv-v3/comunicacao-criativos-lp-3.png",
    cta: "Quero um marketing assim",
  },
  {
    titulo: "Tráfego pago",
    texto: (
      <>
        Campanhas inteligentes que <strong>enviam as conversões de volta para a Meta</strong>. O
        algoritmo aprende com <strong>quem fechou contrato</strong>, não com quem só clicou, e passa
        a buscar mais clientes como esses.
      </>
    ),
    Animacao: TrafegoAnimacao,
    cta: "Quero campanhas inteligentes",
  },
  {
    titulo: "IA que fecha contratos",
    texto: (
      <>
        <strong>Enquanto você dorme</strong>, a IA atende o cliente, faz a triagem do caso, apresenta
        a proposta e <strong>envia o contrato de honorários para assinatura</strong>. Você acorda com
        o <strong>contrato assinado</strong>.
      </>
    ),
    Animacao: IaAnimacao,
    cta: "Quero a IA no meu escritório",
  },
  {
    titulo: "CRM",
    texto: (
      <>
        Cada cliente numa etapa, <strong>da primeira mensagem ao contrato assinado</strong>.{" "}
        <strong>Nada se perde no WhatsApp</strong>.
      </>
    ),
    Animacao: CrmAnimacao,
    cta: "Quero o CRM da Scale",
  },
  {
    titulo: "Treinamento comercial",
    texto: (
      <>
        Você e a sua equipe aprendem a conduzir a consulta e{" "}
        <strong>responder o “quanto custa?”</strong> até o <strong>contrato de honorários</strong>.
      </>
    ),
    Animacao: ComercialAnimacao,
    cta: "Quero treinar a minha equipe",
  },
  {
    titulo: "Clone digital",
    texto: (
      <>
        Vídeos com a <strong>sua imagem e a sua voz</strong>, criados com IA,{" "}
        <strong>sem você parar o escritório para gravar</strong>.
      </>
    ),
    // Vídeo vertical no mesmo quadro paisagem dos outros slides, recortado
    // no rosto (ver .m2-slide__midia--clone).
    video: "clone",
    clone: true,
    cta: "Quero o meu clone",
  },
];

const dois = (n: number) => String(n).padStart(2, "0");

export function FrentesSection() {
  const trilho = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [ativa, setAtiva] = useState(0);
  const [emTela, setEmTela] = useState(false);
  const toque = useRef(0);
  const ir = (i: number) => setAtiva(Math.max(0, Math.min(frentes.length - 1, i)));

  // Desktop: o scroll vertical passa os slides (tela presa). Celular: sem
  // trava, a dobra rola normal e o slide passa pelo botão "Próximo" ou
  // arrastando para o lado; aqui só se acompanha se a dobra está em tela.
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const celular = window.matchMedia("(max-width: 1023px)");

    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      setEmTela(r.top < window.innerHeight && r.bottom > 0);
      if (celular.matches) return;
      const percurso = r.height - window.innerHeight;
      const p = percurso > 0 ? Math.max(0, Math.min(1, -r.top / percurso)) : 0;
      setAtiva(Math.min(frentes.length - 1, Math.floor(p * frentes.length)));
    };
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

  // Só o vídeo do slide ativo toca, e só com a dobra em tela.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (emTela && i === ativa) v.play().catch(() => {});
      else v.pause();
    });
  }, [ativa, emTela]);

  return (
    <section className="m2-frentes" id="frentes" aria-labelledby="m2-frentes-title">
      <div className="m2-frentes__head">
        <p className="m2-tag">[ O que a Scale faz ]</p>
        <h2 id="m2-frentes-title" className="m2-display m2-frentes__titulo">
          <span className="m2-display__linha">Seis frentes,</span>
          <span className="m2-display__linha m2-display__linha--recuo">
            <span className="m2-grad">uma empresa só.</span>
          </span>
        </h2>
        <p className="m2-frentes__sub">
          Tudo o que o seu escritório precisa para conseguir e fechar clientes.
        </p>
      </div>

      <div
        className="m2-frentes__trilho"
        ref={trilho}
        style={{ "--m2-slides": frentes.length } as React.CSSProperties}
      >
        <div className="m2-frentes__palco">
          <ol
            className="m2-slides"
            style={{ "--m2-ativa": ativa } as React.CSSProperties}
            onTouchStart={(e) => {
              toque.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - toque.current;
              if (Math.abs(dx) > 50) ir(ativa + (dx < 0 ? 1 : -1));
            }}
          >
            {frentes.map((f, i) => (
              <li
                key={f.titulo}
                className={`m2-slide${i === ativa ? " is-ativa" : ""}`}
                aria-hidden={i === ativa ? undefined : true}
              >
                <div
                  className={`m2-slide__midia${f.clone ? " m2-slide__midia--clone" : ""}${f.imagem ? " m2-slide__midia--foto" : ""}`}
                >
                  {f.video ? (
                    <video
                      ref={(el) => {
                        videos.current[i] = el;
                      }}
                      src={`${BASE}/${f.video}.mp4`}
                      poster={`${BASE}/${f.video}.jpg`}
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden="true"
                    />
                  ) : f.Animacao ? (
                    <f.Animacao key={i === ativa ? "ativa" : "parada"} />
                  ) : f.imagem ? (
                    <Image
                      src={f.imagem}
                      alt=""
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  ) : (
                    <Placeholder descricao={f.placeholder ?? f.titulo} />
                  )}
                </div>

                <div className="m2-slide__texto">
                  <span className="m2-slide__num">{dois(i + 1)}</span>
                  <h3 className="m2-slide__titulo">{f.titulo}</h3>
                  <p className="m2-slide__desc">{f.texto}</p>
                  <a href="#formulario" className="mj-btn m2-slide__cta" tabIndex={i === ativa ? 0 : -1}>
                    {f.cta}
                    <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </a>
                </div>
              </li>
            ))}
          </ol>

          <div className="m2-frentes__base">
            <span className="m2-frentes__contador" aria-live="polite">
              {dois(ativa + 1)} / {dois(frentes.length)}
            </span>
            <span className="m2-frentes__barra" aria-hidden="true">
              <i style={{ transform: `scaleX(${(ativa + 1) / frentes.length})` }} />
            </span>
            {/* Convite a seguir rolando: o scroll para baixo é o que passa o
                slide para o lado, e isso não é óbvio. No último, aponta para
                baixo, para a dobra seguinte. */}
            {/* Celular: botão para passar o slide, no lugar do convite. */}
            <button
              type="button"
              className="m2-frentes__proximo"
              onClick={() => ir(ativa === frentes.length - 1 ? 0 : ativa + 1)}
            >
              {ativa === frentes.length - 1 ? "Voltar ao início" : "Próximo"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ativa === frentes.length - 1 ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
              </svg>
            </button>
            <span className={`m2-frentes__rolar${ativa === frentes.length - 1 ? " is-fim" : ""}`} aria-hidden="true">
              {ativa === frentes.length - 1 ? "Continue rolando" : "Role para continuar"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
