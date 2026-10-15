"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";

// Todo botão da página abre o mesmo modal com o formulário. O modal é um
// <dialog> nativo aberto com showModal(): o navegador cuida do foco preso
// dentro dele, do Esc e de esconder o resto da página dos leitores de tela.
//
// O envio é o das LPs de tráfego (Make + /api/lead-lp + Excel), NUNCA o do
// institucional (postToCrmWebhook / lead-contato|blog|cases): ver CLAUDE.md,
// "Lead de LP não é lead orgânico".

type LeadModalContext = { abrir: () => void };

const Ctx = createContext<LeadModalContext | null>(null);

function useLeadModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLeadModal precisa de <LeadModalProvider>");
  return ctx;
}

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const abrir = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // showModal() foca o primeiro focável, que é o "fechar". Quem abriu o
    // modal veio preencher: o foco vai para o primeiro campo.
    dialog.querySelector<HTMLInputElement>("input")?.focus();
  }, []);

  const fechar = useCallback(() => dialogRef.current?.close(), []);

  return (
    <Ctx.Provider value={{ abrir }}>
      {children}
      <dialog
        ref={dialogRef}
        className="sv3-modal"
        aria-labelledby="sv3-modal-title"
        // Clique no fundo escurecido fecha. O painel ocupa o <dialog> inteiro,
        // então só um clique fora dele tem o próprio <dialog> como alvo.
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
      >
        <div className="sv3-modal__panel">
          <button type="button" className="sv3-modal__close" onClick={fechar} aria-label="Fechar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <LeadForm />
        </div>
      </dialog>
    </Ctx.Provider>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/** Botão padrão da página: sempre abre o modal do formulário. */
export function CtaButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { abrir } = useLeadModal();
  return (
    <button type="button" className={`sv3-btn ${className}`.trim()} onClick={abrir}>
      <span className="sv3-btn__label">{children}</span>
      <span className="sv3-btn__chip">
        <ArrowIcon />
      </span>
    </button>
  );
}

// Os cinco campos padrão das LPs de tráfego, com os mesmos values e labels
// de faturamento: o Make mapeia por eles para o Monday, e mudar aqui quebra
// a coluna lá.
const faturamentoOptions = [
  { value: "menos_30k", label: "Menos de R$ 30 mil" },
  { value: "30_50k", label: "Entre R$ 30 mil e R$ 50 mil" },
  { value: "50_100k", label: "Entre R$ 50 mil e R$ 100 mil" },
  { value: "100k_plus", label: "Mais de R$ 100 mil" },
  { value: "prefiro_nao_informar", label: "Prefiro não informar" },
];

function LeadForm() {
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [telInvalid, setTelInvalid] = useState(false);
  const [email, setEmail] = useState("");
  const [arroba, setArroba] = useState("");
  const [fat, setFat] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (nome.trim().length < 2) {
      setError("Informe seu nome completo.");
      return;
    }
    if (!isValidPhone(tel)) {
      setError("Informe um WhatsApp válido com DDD, ex: (11) 99999-9999.");
      setTelInvalid(true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (!arroba.trim() || arroba.trim() === "@") {
      setError("Informe o @ do Instagram do escritório.");
      return;
    }
    if (!fat) {
      setError("Selecione uma faixa de faturamento.");
      return;
    }

    let handle = arroba.trim();
    if (!handle.startsWith("@")) handle = "@" + handle;

    const leadId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : "lead-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);

    // Mesmo formato de payload das outras LPs (o Make mapeia por chave). A
    // origem da página NÃO é declarada aqui: vem medida de capturarTracking()
    // — ver CLAUDE.md, "Rastreio é medido, não declarado".
    const payload = {
      lead_id: leadId,
      nome: nome.trim(),
      email: email.trim(),
      perfilArroba: handle,
      telefone: tel,
      telefoneDigits: digitsOnly(tel),
      faturamento: fat,
      faturamentoLabel: faturamentoOptions.find((o) => o.value === fat)?.label || fat,
      consentiuContato: true,
      origem: "scale-adv-v3-modal",
      form_name: "scale_adv_v3_lp",
      criadoEm: new Date().toISOString(),
      ...capturarTracking(),
    };

    setSubmitting(true);
    setSuccess(true);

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

  if (success) {
    return (
      <div className="sv3-form sv3-form--success" role="status">
        <p className="sv3-eyebrow sv3-eyebrow--dark">Recebido</p>
        <p id="sv3-modal-title" className="sv3-form__title">
          Obrigado. <strong>Seus dados chegaram ao nosso time.</strong>
        </p>
        <p className="sv3-form__text">
          Em horário comercial, um especialista da Scale fala com você pelo WhatsApp em poucos
          minutos para agendar o diagnóstico estratégico.
        </p>
      </div>
    );
  }

  return (
    <form className="sv3-form" onSubmit={handleSubmit} noValidate>
      <p className="sv3-eyebrow sv3-eyebrow--dark">Diagnóstico estratégico</p>
      <p id="sv3-modal-title" className="sv3-form__title">
        Vamos entender a <strong>operação do seu escritório.</strong>
      </p>
      <p className="sv3-form__text">
        Preencha os dados abaixo. Um especialista entra em contato pelo WhatsApp para agendar a
        conversa.
      </p>

      <div className="sv3-form__fields">
        <label className="sv3-field">
          <span className="sv3-field__label">Nome completo</span>
          <input
            type="text"
            autoComplete="name"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label className={`sv3-field${telInvalid ? " sv3-field--invalid" : ""}`}>
          <span className="sv3-field__label">WhatsApp com DDD</span>
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            value={tel}
            onChange={(e) => {
              setTel(maskPhone(e.target.value));
              setTelInvalid(false);
            }}
            onBlur={() => setTelInvalid(!!tel && !isValidPhone(tel))}
          />
          {telInvalid && <span className="sv3-field__hint">Confira o DDD e o número.</span>}
        </label>

        <label className="sv3-field">
          <span className="sv3-field__label">E-mail</span>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="sv3-field">
          <span className="sv3-field__label">Instagram do escritório</span>
          <input
            type="text"
            autoComplete="off"
            placeholder="@seuescritorio"
            value={arroba}
            onChange={(e) => setArroba(e.target.value)}
          />
        </label>

        <label className="sv3-field">
          <span className="sv3-field__label">Faturamento mensal aproximado</span>
          <span className="sv3-field__select">
            <select
              className={fat ? "" : "sv3-field__select--empty"}
              value={fat}
              onChange={(e) => setFat(e.target.value)}
            >
              <option value="">Selecione uma faixa</option>
              {faturamentoOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>
      </div>

      {error && (
        <p className="sv3-form__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="sv3-btn sv3-btn--block" disabled={submitting}>
        <span className="sv3-btn__label">Solicitar diagnóstico estratégico</span>
        <span className="sv3-btn__chip">
          <ArrowIcon />
        </span>
      </button>

      <p className="sv3-form__legal">
        Ao enviar, você concorda em receber contato da nossa equipe por e-mail ou WhatsApp. Seus
        dados não são compartilhados.
      </p>
    </form>
  );
}
