"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";
import "./mktjuris-formulario.css";

// Formulário uma pergunta por vez (estilo Typeform), de dois jeitos, com o
// mesmo layout e o mesmo envio:
// - FormularioTelaCheia: por cima de tudo. Qualquer link para "#formulario"
//   abre ele (o clique é interceptado aqui), e a URL com #formulario também;
// - FormularioDobra: uma dobra de 100vh na própria página, logo depois das
//   logos, para quem quiser preencher sem clicar em nada.
//
// Visual na linha do formulário do site do Rafael Albergaria (projeto local,
// ContactModal): selo da etapa no topo, subtítulo em todas as perguntas e
// a marca d'água vertical gigante.
//
// O envio é o mesmo da /mktjuris (LeadForm.tsx de lá): os cinco campos
// padrão das LPs de tráfego, os mesmos values de faturamento (o Make mapeia
// por eles para o Monday) e o rastreio medido de capturarTracking(), nunca
// declarado — ver CLAUDE.md, "Rastreio é medido, não declarado". Mudou o
// payload? Mude nos três destinos (Make, /api/lead-lp, planilha).
const faturamentoOptions = [
  { value: "menos_30k", label: "Menos de R$ 30 mil" },
  { value: "30_50k", label: "Entre R$ 30 mil e R$ 50 mil" },
  { value: "50_100k", label: "Entre R$ 50 mil e R$ 100 mil" },
  { value: "100k_plus", label: "Mais de R$ 100 mil" },
  { value: "prefiro_nao_informar", label: "Prefiro não informar" },
];

type Campo = "nome" | "tel" | "email" | "arroba" | "fat";
const ordem: Campo[] = ["nome", "tel", "email", "arroba", "fat"];
const LETRAS = ["A", "B", "C", "D", "E"];
// Rótulo curto de cada etapa, no selo do topo.
const ROTULOS: Record<Campo, string> = {
  nome: "Nome completo",
  tel: "WhatsApp",
  email: "E-mail",
  arroba: "Instagram",
  fat: "Faturamento",
};
const dois = (n: number) => String(n).padStart(2, "0");

function erroDe(campo: Campo, v: Record<Campo, string>): string {
  switch (campo) {
    case "nome":
      return v.nome.trim().length < 2 ? "Informe seu nome completo." : "";
    case "tel":
      return isValidPhone(v.tel)
        ? ""
        : "Informe um WhatsApp válido com DDD, ex: (11) 99999-9999.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())
        ? ""
        : "Informe um e-mail válido.";
    case "arroba":
      return !v.arroba.trim() || v.arroba.trim() === "@"
        ? "Informe o @ do Instagram do escritório."
        : "";
    case "fat":
      return v.fat ? "" : "Selecione uma faixa de faturamento.";
  }
}

function enviar(v: Record<Campo, string>) {
  let handle = v.arroba.trim();
  if (!handle.startsWith("@")) handle = "@" + handle;

  const leadId =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : "lead-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);

  const payload = {
    lead_id: leadId,
    nome: v.nome.trim(),
    email: v.email.trim(),
    perfilArroba: handle,
    telefone: v.tel,
    telefoneDigits: digitsOnly(v.tel),
    faturamento: v.fat,
    faturamentoLabel:
      faturamentoOptions.find((o) => o.value === v.fat)?.label || v.fat,
    consentiuContato: true,
    origem: "mktjuris-2-inline",
    form_name: "mktjuris_2_lp",
    criadoEm: new Date().toISOString(),
    ...capturarTracking(),
  };

  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "lead_submit_success", payload });

  fetch(MAKE_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {});

  fetch("/api/lead-lp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {});

  fetch(EXCEL_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    mode: "no-cors",
  }).catch(() => {});
}

export function FormularioTelaCheia() {
  return <Formulario />;
}

export function FormularioDobra() {
  return <Formulario embutido />;
}

function Formulario({ embutido = false }: { embutido?: boolean }) {
  const [abertoModal, setAberto] = useState(false);
  const aberto = embutido || abertoModal;
  const idPergunta = useId();
  const raiz = useRef<HTMLElement & HTMLDivElement>(null);
  // Na dobra, o foco só vai para o campo depois que a pessoa começou: focar
  // logo ao carregar faria a página rolar sozinha até aqui.
  const interagiu = useRef(false);
  const [passo, setPasso] = useState(0);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");
  const [v, setV] = useState<Record<Campo, string>>({
    nome: "",
    tel: "",
    email: "",
    arroba: "",
    fat: "",
  });
  const campoRef = useRef<HTMLInputElement>(null);

  const abrir = useCallback(() => {
    setAberto(true);
    setErro("");
  }, []);

  const fechar = useCallback(() => {
    setAberto(false);
    if (window.location.hash === "#formulario") {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  // Todo link para #formulario abre o formulário em vez de rolar.
  useEffect(() => {
    if (embutido) return;
    const noClique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.(
        'a[href="#formulario"]',
      );
      if (!a) return;
      e.preventDefault();
      abrir();
    };
    document.addEventListener("click", noClique);
    let primeiro = 0;
    if (window.location.hash === "#formulario")
      primeiro = window.setTimeout(abrir, 0);
    return () => {
      document.removeEventListener("click", noClique);
      clearTimeout(primeiro);
    };
  }, [abrir, embutido]);

  // Aberto por cima: trava o scroll da página e fecha com Esc.
  useEffect(() => {
    if (embutido || !aberto) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [aberto, embutido, fechar]);

  // Foco no campo da pergunta da vez.
  useEffect(() => {
    if (!aberto || enviado) return;
    if (embutido && !interagiu.current) return;
    campoRef.current?.focus({ preventScroll: embutido });
  }, [aberto, passo, enviado, embutido]);

  const campo = ordem[passo];

  function avancar(valores = v) {
    interagiu.current = true;
    const msg = erroDe(campo, valores);
    if (msg) {
      setErro(msg);
      return;
    }
    setErro("");
    if (passo < ordem.length - 1) {
      setPasso(passo + 1);
      return;
    }
    // Última pergunta: confere tudo antes de enviar.
    const falta = ordem.find((c) => erroDe(c, valores));
    if (falta) {
      setPasso(ordem.indexOf(falta));
      setErro(erroDe(falta, valores));
      return;
    }
    enviar(valores);
    setEnviado(true);
  }

  function escolher(valor: string) {
    const novos = { ...v, fat: valor };
    setV(novos);
    // Pequena pausa para o clique aparecer marcado antes de enviar.
    window.setTimeout(() => avancar(novos), 260);
  }

  // Atalho de teclado das opções: A a E.
  useEffect(() => {
    if (!aberto || enviado || campo !== "fat") return;
    const onKey = (e: KeyboardEvent) => {
      // Na dobra, só com o foco dentro dela: uma letra digitada em outro
      // ponto da página não pode escolher a faixa.
      if (embutido && !raiz.current?.contains(document.activeElement)) return;
      const i = LETRAS.indexOf(e.key.toUpperCase());
      if (i >= 0 && faturamentoOptions[i])
        escolher(faturamentoOptions[i].value);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!aberto) return null;

  const primeiroNome = v.nome.trim().split(/\s+/)[0] || "";
  const perguntas: Record<Campo, { titulo: string; ajuda?: string }> = {
    nome: {
      titulo: "Para começar, como podemos te chamar?",
      ajuda:
        "Digite o seu nome completo para prepararmos o diagnóstico do escritório.",
    },
    tel: {
      titulo: primeiroNome
        ? `Prazer, ${primeiroNome}. Qual é o seu WhatsApp?`
        : "Qual é o seu WhatsApp?",
      ajuda: "Com DDD. É por ele que o especialista vai falar com você.",
    },
    email: {
      titulo: "E o seu melhor e-mail?",
      ajuda: "Para enviarmos o resumo da reunião.",
    },
    arroba: {
      titulo: "Qual é o @ do Instagram do escritório?",
      ajuda: "Usamos para entender como o escritório se apresenta hoje.",
    },
    fat: {
      titulo: "Qual é o faturamento mensal aproximado do escritório?",
      ajuda: "Escolha uma opção.",
    },
  };
  const pergunta = perguntas[campo];
  const Raiz = embutido ? "section" : "div";
  const progresso = enviado ? 1 : passo / ordem.length;

  return (
    <Raiz
      ref={raiz}
      className={`m2-tf${embutido ? " m2-tf--embutido" : ""}`}
      {...(embutido
        ? { id: "diagnostico", "aria-labelledby": idPergunta }
        : {
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": idPergunta,
          })}
    >
      {/* Na dobra: ponto de encaixe do scroll, onde o quadro cobre a tela
          exatamente (ver .m2-tf__encaixe). */}
      {embutido ? <span className="m2-tf__encaixe" aria-hidden="true" /> : null}
      {/* Quadro de uma tela. Na dobra ele fica preso (sticky) enquanto as
          logos esmaecem por cima, e só depois rola com a página. */}
      <div className="m2-tf__quadro">
        <div className="m2-tf__progresso" aria-hidden="true">
          <i style={{ transform: `scaleX(${progresso})` }} />
        </div>

        <p className="m2-tf__marca" aria-hidden="true">
          SCALE
        </p>

        <header className="m2-tf__topo">
          <Image
            src="/images/scale-logo.png"
            alt="Scale Company"
            width={130}
            height={41}
            className="m2-tf__logo"
          />
          <span className="m2-tf__selo">
            {enviado
              ? "Finalizado"
              : `${dois(passo + 1)} / ${dois(ordem.length)} · ${ROTULOS[campo]}`}
          </span>
          {embutido ? null : (
            <button
              type="button"
              className="m2-tf__fechar"
              onClick={fechar}
              aria-label="Fechar formulário"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </header>

        {enviado ? (
          <div className="m2-tf__palco" role="status">
            <div className="m2-tf__pergunta m2-tf__pergunta--fim">
              <h2 id={idPergunta} className="m2-tf__titulo">
                Recebemos seus dados{primeiroNome ? `, ${primeiroNome}` : ""}.
              </h2>
              <p className="m2-tf__ajuda">
                Em poucos minutos, em horário comercial, um de nossos
                especialistas fala com você pelo WhatsApp para agendar a reunião
                estratégica.
              </p>
              {embutido ? null : (
                <button
                  type="button"
                  className="mj-btn m2-tf__ok"
                  onClick={fechar}
                >
                  Voltar para a página
                </button>
              )}
            </div>
          </div>
        ) : (
          <form
            className="m2-tf__palco"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              avancar();
            }}
          >
            <div className="m2-tf__pergunta" key={campo}>
              <h2 id={idPergunta} className="m2-tf__titulo">
                {pergunta.titulo}
              </h2>
              {pergunta.ajuda ? (
                <p className="m2-tf__ajuda">{pergunta.ajuda}</p>
              ) : null}

              {campo === "fat" ? (
                <ul className="m2-tf__opcoes">
                  {faturamentoOptions.map((o, i) => (
                    <li key={o.value}>
                      <button
                        type="button"
                        className={`m2-tf__opcao${v.fat === o.value ? " is-marcada" : ""}`}
                        onClick={() => escolher(o.value)}
                      >
                        <span className="m2-tf__letra">{LETRAS[i]}</span>
                        <span className="m2-tf__rotulo">{o.label}</span>
                        <svg
                          className="m2-tf__seta"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          {v.fat === o.value ? (
                            <path d="M20 6 9 17l-5-5" />
                          ) : (
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          )}
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <input
                  ref={campoRef}
                  className="m2-tf__campo"
                  aria-label={pergunta.titulo}
                  aria-invalid={erro ? true : undefined}
                  {...(campo === "nome" && {
                    type: "text",
                    autoComplete: "name",
                    placeholder: "Seu nome completo",
                  })}
                  {...(campo === "tel" && {
                    type: "tel",
                    inputMode: "numeric" as const,
                    autoComplete: "tel",
                    placeholder: "(11) 99999-9999",
                  })}
                  {...(campo === "email" && {
                    type: "email",
                    inputMode: "email" as const,
                    autoComplete: "email",
                    placeholder: "nome@escritorio.com.br",
                  })}
                  {...(campo === "arroba" && {
                    type: "text",
                    autoComplete: "off",
                    placeholder: "@seuescritorio",
                  })}
                  value={v[campo]}
                  onChange={(e) => {
                    const valor =
                      campo === "tel"
                        ? maskPhone(e.target.value)
                        : e.target.value;
                    setV({ ...v, [campo]: valor });
                    if (erro) setErro("");
                  }}
                />
              )}

              {erro ? (
                <p className="m2-tf__erro" role="alert">
                  {erro}
                </p>
              ) : null}

              {campo !== "fat" ? (
                <div className="m2-tf__acoes">
                  <button type="submit" className="mj-btn m2-tf__ok">
                    OK
                    <svg
                      className="mj-btn__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </button>
                  <span className="m2-tf__dica">
                    ou pressione <b>Enter ↵</b>
                  </span>
                </div>
              ) : (
                <p className="m2-tf__legal">
                  Ao enviar, você concorda em receber contato da nossa equipe
                  por e-mail ou WhatsApp. Seus dados estão 100% seguros.
                </p>
              )}
            </div>

            <div className="m2-tf__nav">
              <button
                type="button"
                onClick={() => {
                  setErro("");
                  setPasso(Math.max(0, passo - 1));
                }}
                disabled={passo === 0}
                aria-label="Pergunta anterior"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>
              <button
                type="submit"
                disabled={campo === "fat"}
                aria-label="Próxima pergunta"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </form>
        )}
      </div>
    </Raiz>
  );
}
