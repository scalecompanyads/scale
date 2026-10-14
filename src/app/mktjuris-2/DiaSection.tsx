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
    titulo: "Um cliente manda mensagem de madrugada. A IA responde na hora.",
    texto:
      "Ela pergunta o que aconteceu, faz as perguntas de triagem da sua área de atuação e marca a consulta na sua agenda. Você acorda com a consulta marcada, e o cliente não foi procurar outro advogado.",
    midia: "loop",
    video: "ia",
  },
  {
    hora: "08:00",
    frentes: ["CRM"],
    titulo: "Você abre o CRM e vê em que etapa está cada cliente.",
    texto:
      "Novo contato, consulta marcada, contrato assinado. Nenhum cliente se perde no WhatsApp e você sabe quantos contratos estão perto de fechar.",
    midia: "loop",
    video: "funil",
  },
  {
    hora: "10:30",
    frentes: ["Comercial"],
    titulo: "Sua equipe atende quem já está pronto para contratar.",
    texto:
      "A conversa chega com todo o histórico do caso. E o nosso treinamento comercial ensina você e a sua equipe a responder o “quanto custa?” e fechar o contrato de honorários.",
    midia: "loop",
    video: "atendimento",
  },
  {
    hora: "15:00",
    frentes: ["Clone"],
    titulo: "Um vídeo seu foi publicado hoje. Você não precisou gravar.",
    texto:
      "O clone digital é criado com IA a partir da sua imagem e da sua voz. Você aprova o roteiro e o vídeo fica pronto, sem tirar tempo de audiência e atendimento. O vídeo ao lado foi feito assim. Ative o som.",
    midia: "clone",
    video: "clone",
  },
  {
    hora: "19:00",
    frentes: ["Tráfego pago", "Marketing"],
    titulo: "Você sabe quanto custou cada cliente que fechou.",
    texto:
      "Anúncios no Google e no Instagram para a sua área de atuação, dentro das regras da OAB. Você vê quanto investiu em cada campanha e quantos contratos ela trouxe. O que não traz cliente é cortado.",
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
          Como fica o dia do seu escritório com a Scale
        </h2>
        <p className="mj-dia__sub">
          Veja cada parte funcionando: as telas da nossa ferramenta, um vídeo feito com clone
          digital e o relato de uma cliente.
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
          Tudo isso com uma empresa só, que responde pelo resultado.
        </p>
        <a href="#formulario" className="mj-btn">
          Quero isso no meu escritório
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
