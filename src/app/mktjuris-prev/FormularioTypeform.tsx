"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";

// Formulário em tela cheia, uma pergunta por vez (estilo Typeform). Não há
// formulário na página: ele só existe depois que a pessoa clica num botão
// para "#formulario" (o clique é interceptado aqui). Motivo: o navegador do
// Meta rolava a página sozinho até o formulário quando ela abria pelo
// anúncio, pulando a hero. Sem formulário no HTML, não há para onde rolar.
// Pelo mesmo motivo, chegar com #formulario na URL NÃO abre o formulário.
//
// Lógica de perguntas na linha do FormularioTelaCheia da /mktjuris-2. O
// envio é o das LPs de tráfego: os cinco campos padrão, os mesmos values de
// faturamento (o Make mapeia por eles para o Monday) e o rastreio medido de
// capturarTracking(), nunca declarado (CLAUDE.md, "Rastreio é medido, não
// declarado"). Mudou o payload? Mude nos três destinos (Make, /api/lead-lp,
// planilha).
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

function erroDe(campo: Campo, v: Record<Campo, string>): string {
  switch (campo) {
    case "nome":
      return v.nome.trim().length < 2 ? "Informe seu nome completo." : "";
    case "tel":
      return isValidPhone(v.tel) ? "" : "Informe um WhatsApp válido com DDD, ex: (11) 99999-9999.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? "" : "Informe um e-mail válido.";
    case "arroba":
      return !v.arroba.trim() || v.arroba.trim() === "@" ? "Informe o @ do Instagram do escritório." : "";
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
    faturamentoLabel: faturamentoOptions.find((o) => o.value === v.fat)?.label || v.fat,
    consentiuContato: true,
    origem: "mktjuris-prev-inline",
    form_name: "mktjuris_prev_lp",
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

const VAZIO: Record<Campo, string> = { nome: "", tel: "", email: "", arroba: "", fat: "" };

export function FormularioTypeform() {
  const [aberto, setAberto] = useState(false);
  const [passo, setPasso] = useState(0);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");
  const [v, setV] = useState<Record<Campo, string>>(VAZIO);
  const idPergunta = useId();
  const campoRef = useRef<HTMLInputElement>(null);
  const raizRef = useRef<HTMLDivElement>(null);

  const fechar = useCallback(() => setAberto(false), []);

  // Todo link para #formulario abre o formulário (e não muda a URL).
  useEffect(() => {
    const noClique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#formulario"]');
      if (!a) return;
      e.preventDefault();
      setErro("");
      setAberto(true);
    };
    document.addEventListener("click", noClique);
    return () => document.removeEventListener("click", noClique);
  }, []);

  // Aberto: trava a rolagem da página e fecha com Esc.
  useEffect(() => {
    if (!aberto) return;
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
  }, [aberto, fechar]);

  const campo = ordem[passo];

  // Foco no campo da pergunta da vez. Sem campo de digitar (faturamento,
  // tela final), o foco fica no próprio diálogo: no botão de fechar, ele
  // aparecia contornado como se estivesse selecionado.
  useEffect(() => {
    if (!aberto) return;
    if (enviado || campo === "fat") raizRef.current?.focus({ preventScroll: true });
    else campoRef.current?.focus({ preventScroll: true });
  }, [aberto, passo, enviado, campo]);

  // Teclado aberto entre as perguntas, no celular. O iPhone só abre o
  // teclado se o foco acontecer dentro do próprio toque; com um useEffect o
  // foco chega depois e o teclado fecha a cada pergunta. Então a próxima
  // pergunta é renderizada na hora (flushSync) e o campo novo é focado ainda
  // dentro do toque ou do Enter. Os botões, por sua vez, não roubam o foco
  // do campo (manterFoco). Na de faturamento não há o que digitar: o teclado
  // fecha mesmo.
  function irPara(novo: number) {
    flushSync(() => setPasso(novo));
    if (ordem[novo] === "fat") (document.activeElement as HTMLElement | null)?.blur();
    else campoRef.current?.focus({ preventScroll: true });
  }

  function avancar(valores = v) {
    const msg = erroDe(campo, valores);
    if (msg) {
      setErro(msg);
      return;
    }
    setErro("");
    if (passo < ordem.length - 1) {
      irPara(passo + 1);
      return;
    }
    const falta = ordem.find((c) => erroDe(c, valores));
    if (falta) {
      irPara(ordem.indexOf(falta));
      setErro(erroDe(falta, valores));
      return;
    }
    enviar(valores);
    setEnviado(true);
  }

  function escolher(valor: string) {
    const novos = { ...v, fat: valor };
    setV(novos);
    // Pausa curta para a opção aparecer marcada antes de enviar.
    window.setTimeout(() => avancar(novos), 260);
  }

  // Atalho das opções de faturamento: A a E.
  useEffect(() => {
    if (!aberto || enviado || campo !== "fat") return;
    const onKey = (e: KeyboardEvent) => {
      const i = LETRAS.indexOf(e.key.toUpperCase());
      if (i >= 0 && faturamentoOptions[i]) escolher(faturamentoOptions[i].value);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!aberto) return null;

  const primeiroNome = v.nome.trim().split(/\s+/)[0] || "";
  const perguntas: Record<Campo, { titulo: string; ajuda: string }> = {
    nome: {
      titulo: "Para começar, como podemos te chamar?",
      ajuda: "Seu nome completo, para o especialista já chegar sabendo com quem fala.",
    },
    tel: {
      titulo: primeiroNome ? `Prazer, ${primeiroNome}. Qual é o seu WhatsApp?` : "Qual é o seu WhatsApp?",
      ajuda: "Com DDD. É por ele que o especialista vai falar com você.",
    },
    email: {
      titulo: "E o seu melhor e-mail?",
      ajuda: "Para enviarmos o resumo do diagnóstico.",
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
  const voltar = () => {
    setErro("");
    irPara(Math.max(0, passo - 1));
  };
  // No toque, o botão não tira o foco do campo (o clique continua valendo).
  const manterFoco = (e: React.PointerEvent | React.MouseEvent) => e.preventDefault();

  return (
    <div ref={raizRef} tabIndex={-1} className="mp-tf" role="dialog" aria-modal="true" aria-labelledby={idPergunta}>
      {/* Progresso numa barra fina colada no topo da tela. */}
      <div className="mp-tf__barra" aria-hidden="true">
        <i style={{ transform: `scaleX(${enviado ? 1 : passo / ordem.length})` }} />
      </div>

      {/* Fundo: a imagem da hero da home do institucional, desfocada e
          apagada sobre o escuro. Desfocada, qualidade baixa não aparece. */}
      <div className="mp-tf__fundo" aria-hidden="true">
        <Image src="/images/hero-home-bg.png" alt="" fill sizes="100vw" quality={50} />
      </div>

      <header className="mp-tf__topo">
        <Image src="/images/scale-logo.png" alt="Scale Company" width={584} height={182} sizes="7rem" className="mp-tf__logo" />
        <button type="button" className="mp-tf__fechar" onClick={fechar} aria-label="Fechar formulário">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      {enviado ? (
        <div className="mp-tf__palco" role="status">
          <div className="mp-tf__pergunta">
            <span className="mp-tf__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <h2 id={idPergunta} className="mp-tf__titulo">
              Recebemos seus dados{primeiroNome ? `, ${primeiroNome}` : ""}.
            </h2>
            <p className="mp-tf__ajuda">
              Em poucos minutos, em horário comercial, um especialista da Scale fala com você pelo
              WhatsApp para agendar o diagnóstico.
            </p>
            <button type="button" className="mp-btn mp-tf__ok" onClick={fechar}>
              Voltar para a página
            </button>
          </div>
        </div>
      ) : (
        <form
          className="mp-tf__palco"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            avancar();
          }}
        >
          <div className="mp-tf__pergunta" key={campo}>
            {/* Número da pergunta num cardzinho discreto. */}
            <span className="mp-tf__num" aria-hidden="true">
              {passo + 1}
            </span>
            <h2 id={idPergunta} className="mp-tf__titulo">
              {pergunta.titulo}
            </h2>
            <p className="mp-tf__ajuda">{pergunta.ajuda}</p>

            {campo === "fat" ? (
              <ul className="mp-tf__opcoes">
                {faturamentoOptions.map((o, i) => (
                  <li key={o.value}>
                    <button
                      type="button"
                      className={`mp-tf__opcao${v.fat === o.value ? " is-marcada" : ""}`}
                      onClick={() => escolher(o.value)}
                    >
                      <span className="mp-tf__letra">{LETRAS[i]}</span>
                      <span className="mp-tf__rotulo">{o.label}</span>
                      <svg className="mp-tf__marca" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <input
                ref={campoRef}
                className="mp-tf__campo"
                aria-label={pergunta.titulo}
                aria-invalid={erro ? true : undefined}
                enterKeyHint={campo === "arroba" ? "done" : "next"}
                {...(campo === "nome" && { type: "text", autoComplete: "name", autoCapitalize: "words", placeholder: "Digite seu nome completo" })}
                {...(campo === "tel" && {
                  type: "tel",
                  inputMode: "numeric" as const,
                  autoComplete: "tel-national",
                  placeholder: "(11) 99999-9999",
                })}
                {...(campo === "email" && {
                  type: "email",
                  inputMode: "email" as const,
                  autoComplete: "email",
                  autoCapitalize: "none",
                  placeholder: "nome@escritorio.com.br",
                })}
                {...(campo === "arroba" && {
                  type: "text",
                  autoComplete: "off",
                  autoCapitalize: "none",
                  autoCorrect: "off",
                  placeholder: "@seuescritorio",
                })}
                value={v[campo]}
                onChange={(e) => {
                  const valor = campo === "tel" ? maskPhone(e.target.value) : e.target.value;
                  setV({ ...v, [campo]: valor });
                  if (erro) setErro("");
                }}
              />
            )}

            {erro ? (
              <p className="mp-tf__erro" role="alert">
                {erro}
              </p>
            ) : null}

            {campo !== "fat" ? (
              <div className="mp-tf__acoes">
                <button type="submit" className="mp-btn mp-tf__ok" onPointerDown={manterFoco} onMouseDown={manterFoco}>
                  Continuar
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <span className="mp-tf__dica">
                  ou pressione <b>Enter ↵</b>
                </span>
              </div>
            ) : (
              <p className="mp-tf__legal">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                Ao enviar, você concorda em receber contato da nossa equipe por e-mail ou WhatsApp.
                Seus dados estão 100% seguros.
              </p>
            )}
          </div>

          {/* Anterior/próxima no canto, como no Typeform. */}
          <div className="mp-tf__nav">
            <button type="button" onClick={voltar} onPointerDown={manterFoco} onMouseDown={manterFoco} disabled={passo === 0} aria-label="Pergunta anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 15 6-6 6 6" />
              </svg>
            </button>
            <button type="submit" onPointerDown={manterFoco} onMouseDown={manterFoco} disabled={campo === "fat"} aria-label="Próxima pergunta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
