"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Card "Atendimento" do Método: uma conversa de WhatsApp simplificada,
// redesenhada a partir da tela de conversas do CRM da Scale (lead à
// esquerda, agente de IA à direita, avisos de sistema no meio). As mensagens
// entram uma a uma, com "digitando" antes das respostas da IA, e a conversa
// recomeça em loop. Só anima enquanto o card está na tela; com movimento
// reduzido, mostra a conversa inteira parada.
//
// É ilustração de produto, não print: nomes e horários são de exemplo.
type Mensagem = {
  tipo: "lead" | "ia" | "sistema";
  texto: string;
  hora?: string;
  /** Pausa antes de a mensagem aparecer (ms). */
  atraso: number;
  /** Tempo de "digitando" antes da mensagem (só IA). */
  digitando?: number;
};

const roteiro: Mensagem[] = [
  { tipo: "lead", texto: "Meu irmão acabou de ser preso, preciso de um advogado.", hora: "13:10", atraso: 600 },
  {
    tipo: "ia",
    texto: "Oi! Aqui é o Diego, do escritório. Respira fundo, você fez certo em chamar a gente.",
    hora: "13:10",
    atraso: 500,
    digitando: 1400,
  },
  { tipo: "ia", texto: "Sabe para qual delegacia levaram ele?", hora: "13:10", atraso: 300, digitando: 900 },
  { tipo: "lead", texto: "Sim, para a 3ª DP do centro.", hora: "13:11", atraso: 1300 },
  { tipo: "sistema", texto: "Uma pessoa do escritório assumiu a conversa.", atraso: 1100 },
];

// Quanto a conversa completa fica na tela antes de recomeçar.
const PAUSA_FINAL = 3800;
const SAIDA = 450;

const MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)";

function assinarMovimento(aviso: () => void) {
  const mq = window.matchMedia(MOVIMENTO_REDUZIDO);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
}

export function ChatAtendimento() {
  const raiz = useRef<HTMLDivElement>(null);
  const [visiveis, setVisiveis] = useState(0);
  const [digitando, setDigitando] = useState(false);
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
        setVisiveis(0);
        for (let i = 0; i < roteiro.length; i++) {
          const msg = roteiro[i];
          await esperar(msg.atraso);
          if (cancelado) return;
          if (msg.digitando) {
            setDigitando(true);
            await esperar(msg.digitando);
            if (cancelado) return;
            setDigitando(false);
          }
          setVisiveis(i + 1);
        }
        await esperar(PAUSA_FINAL);
        if (cancelado) return;
        setSaindo(true);
        await esperar(SAIDA);
      }
    })();

    return () => {
      cancelado = true;
      timers.forEach(clearTimeout);
      setDigitando(false);
    };
  }, [ativo, estatico]);

  return (
    <div className="sv3-chat" ref={raiz} aria-hidden="true">
      <div className="sv3-chat__top">
        <span className="sv3-chat__avatar">MR</span>
        <span className="sv3-chat__quem">
          <span className="sv3-chat__nome">Marina R.</span>
          <span className="sv3-chat__sub">via WhatsApp · agente Diego</span>
        </span>
        <span className="sv3-chat__etapa">Novo lead</span>
      </div>

      <div className={`sv3-chat__corpo${saindo ? " sv3-chat__corpo--saindo" : ""}`}>
        {roteiro.slice(0, estatico ? roteiro.length : visiveis).map((m, i) =>
          m.tipo === "sistema" ? (
            <p className="sv3-chat__sistema" key={i}>
              <span className="sv3-chat__info">i</span>
              {m.texto}
            </p>
          ) : (
            <div className={`sv3-chat__msg sv3-chat__msg--${m.tipo}`} key={i}>
              {m.tipo === "ia" && (roteiro[i - 1]?.tipo !== "ia" || i === 0) ? (
                <span className="sv3-chat__autor">
                  <span className="sv3-chat__badge">IA</span>
                  Diego
                </span>
              ) : null}
              <span className="sv3-chat__texto">{m.texto}</span>
              {m.hora ? (
                <span className="sv3-chat__hora">
                  {m.hora}
                  {m.tipo === "ia" ? <span className="sv3-chat__lido">✓✓</span> : null}
                </span>
              ) : null}
            </div>
          ),
        )}
        {digitando ? (
          <div className="sv3-chat__msg sv3-chat__msg--ia sv3-chat__digitando">
            <span />
            <span />
            <span />
          </div>
        ) : null}
      </div>
    </div>
  );
}
