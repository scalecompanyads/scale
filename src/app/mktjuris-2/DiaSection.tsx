"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./mktjuris-dia.css";

// Dobra 3 da /mktjuris-2: "um dia do seu escritório com a Scale". No lugar
// dos três cards com simulação em CSS da /mktjuris, cinco momentos de um dia
// numa linha do tempo, cada um com a frente funcionando de verdade:
//
// - os loops da ferramenta são os vídeos de recursos do CRM (feitos em
//   Remotion no projeto CRM-ADV, `video/`), recortados só na tela do produto;
// - o clone é um vídeo real de clone que a Scale fez;
// - o print da IA é feedback de cliente no grupo do WhatsApp.
//
// Arquivos em public/mktjurisv2/. Vídeo novo? Mesmo tratamento: recorte na
// tela, sem áudio (menos o clone), crf ~26, +faststart, e um .jpg de capa.
const BASE = "/mktjurisv2";

type Momento = {
  hora: string;
  frentes: string[];
  titulo: string;
  texto: string;
  midia: "loop" | "clone";
  video: string;
};

const momentos: Momento[] = [
  {
    hora: "02:14",
    frentes: ["IA"],
    titulo: "Um lead chama de madrugada. A IA atende antes de ele procurar outro advogado.",
    texto:
      "Ela entende o caso, faz a triagem da sua área, preenche a ficha e marca a consulta na sua agenda. Você acorda com o compromisso marcado, não com uma mensagem sem resposta.",
    midia: "loop",
    video: "ia",
  },
  {
    hora: "08:00",
    frentes: ["CRM"],
    titulo: "Você chega ao escritório e o funil já está em dia.",
    texto:
      "Cada lead na etapa certa: novo, consulta marcada, contrato assinado. Ninguém se perde numa conversa de WhatsApp e nada depende da memória da secretária.",
    midia: "loop",
    video: "funil",
  },
  {
    hora: "10:30",
    frentes: ["Comercial"],
    titulo: "Sua equipe só conversa com quem já quer contratar.",
    texto:
      "Os casos chegam triados, com o histórico inteiro da conversa. E o nosso treinamento comercial ensina o seu time a ir do “quanto custa?” ao contrato assinado.",
    midia: "loop",
    video: "atendimento",
  },
  {
    hora: "15:00",
    frentes: ["Clone"],
    titulo: "O vídeo de hoje foi ao ar. Você não gravou.",
    texto:
      "Esse advogado não estava na frente da câmera. É o clone dele, feito pela Scale: o rosto, a voz e o jeito de falar, chamando pelo nome a cidade de quem assiste. Ative o som e tente achar a diferença.",
    midia: "clone",
    video: "clone",
  },
  {
    hora: "19:00",
    frentes: ["Tráfego", "Marketing"],
    titulo: "A verba de amanhã vai para o anúncio que deu contrato hoje.",
    texto:
      "Você vê quanto custou cada contrato, campanha por campanha, Meta e Google lado a lado. O que não fecha é cortado, o que fecha recebe mais. Criativo, landing page e mídia ficam com a gente.",
    midia: "loop",
    video: "campanhas",
  },
];

// Toca só enquanto está em tela e pausa ao sair: cinco vídeos em loop ao
// mesmo tempo pesariam no celular. Com movimento reduzido, fica na capa.
function useTocaEmTela(ref: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [ref]);
}

function Loop({ nome }: { nome: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useTocaEmTela(ref);
  return (
    <div className="mj-dia__tela">
      <video
        ref={ref}
        className="mj-dia__video"
        src={`${BASE}/${nome}.mp4`}
        poster={`${BASE}/${nome}.jpg`}
        width={880}
        height={780}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
    </div>
  );
}

function Clone() {
  const ref = useRef<HTMLVideoElement>(null);
  const [comSom, setComSom] = useState(false);
  useTocaEmTela(ref);

  function alternarSom() {
    const video = ref.current;
    if (!video) return;
    const ligar = video.muted;
    video.muted = !ligar;
    // Ligou o som: recomeça do início, senão a pessoa pega a frase no meio.
    if (ligar) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    setComSom(ligar);
  }

  return (
    <div className="mj-dia__clone">
      <video
        ref={ref}
        className="mj-dia__video"
        src={`${BASE}/clone.mp4`}
        poster={`${BASE}/clone.jpg`}
        width={720}
        height={1280}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Vídeo feito com o clone digital de um advogado"
      />
      <button type="button" className="mj-dia__som" onClick={alternarSom} aria-pressed={comSom}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {comSom ? (
            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
          ) : (
            <path d="m16 9 5 6M21 9l-5 6" />
          )}
        </svg>
        {comSom ? "Tirar o som" : "Ouvir o clone"}
      </button>
    </div>
  );
}

function Depoimento() {
  return (
    <figure className="mj-dia__prova">
      <Image
        src={`${BASE}/depoimento-ia.jpg`}
        alt="Mensagem da cliente: dos 8 agendamentos de hoje, 4 pessoas fecharam com a gente. E a IA estamos adorando, está ajudando realmente a gente a ter mais tempo para se dedicar em outras tarefas aqui do escritório."
        width={590}
        height={452}
        quality={90}
        sizes="(min-width: 1024px) 22rem, 90vw"
        className="mj-dia__prova-img"
      />
      <figcaption>Eduarda D&rsquo;Emery, cliente Scale, no grupo com o nosso time</figcaption>
    </figure>
  );
}

export function DiaSection() {
  const listaRef = useRef<HTMLOListElement>(null);

  // Cada momento entra quando chega à tela, e o trilho da linha do tempo
  // vai se enchendo com o scroll. Sem JS (ou com movimento reduzido), tudo
  // já aparece pronto: a classe que esconde só é posta aqui.
  useEffect(() => {
    const lista = listaRef.current;
    if (!lista) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lista.classList.add("mj-dia__lista--anima");
    const itens = Array.from(lista.querySelectorAll<HTMLElement>(".mj-dia__item"));
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visivel");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );
    itens.forEach((item) => io.observe(item));

    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const r = lista.getBoundingClientRect();
      const meio = window.innerHeight * 0.55;
      const p = Math.max(0, Math.min(1, (meio - r.top) / r.height));
      lista.style.setProperty("--mj-dia-progresso", p.toFixed(3));
    };
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      io.disconnect();
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, []);

  return (
    <section className="mj-dia" aria-labelledby="mj-dia-title">
      <div className="mj-dia__head">
        <p className="mj-dia__kicker">Marketing · Tráfego · Comercial · CRM · IA · Clone</p>
        <h2 id="mj-dia-title" className="mj-dia__title">
          Imagine amanhã, no seu escritório, com as seis frentes rodando.
        </h2>
        <p className="mj-dia__sub">
          Nada aqui é promessa de slide. São as telas da nossa ferramenta, um clone que nós
          fizemos e o print de quem já usa.
        </p>
      </div>

      <ol className="mj-dia__lista" ref={listaRef}>
        {momentos.map((m) => (
          <li className={`mj-dia__item mj-dia__item--${m.midia}`} key={m.hora}>
            <div className="mj-dia__marco" aria-hidden="true">
              <span className="mj-dia__ponto" />
            </div>

            <div className="mj-dia__texto">
              <p className="mj-dia__meta">
                <time className="mj-dia__hora">{m.hora}</time>
                {m.frentes.map((f) => (
                  <span className="mj-dia__frente" key={f}>
                    {f}
                  </span>
                ))}
              </p>
              <h3 className="mj-dia__titulo">{m.titulo}</h3>
              <p className="mj-dia__desc">{m.texto}</p>
              {m.video === "ia" ? <Depoimento /> : null}
            </div>

            <div className="mj-dia__midia">
              {m.midia === "clone" ? <Clone /> : <Loop nome={m.video} />}
            </div>
          </li>
        ))}
      </ol>

      <div className="mj-dia__fim">
        <p className="mj-dia__fim-texto">
          E amanhã começa de novo, sem você coordenar fornecedor nenhum.
        </p>
        <a href="#formulario" className="mj-btn">
          Quero esse dia no meu escritório
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
