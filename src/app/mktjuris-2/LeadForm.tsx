"use client";

import { useState } from "react";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";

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

export function LeadForm() {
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
      origem: "mktjuris-2-inline",
      form_name: "mktjuris_2_lp",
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
      <div className="mj-card mj-card--success" role="status">
        <span className="mj-card__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <p className="mj-card__title">Recebemos seus dados.</p>
        <p className="mj-card__text">
          Em poucos minutos, em horário comercial, um de nossos especialistas fala com você pelo
          WhatsApp para agendar a reunião estratégica.
        </p>
      </div>
    );
  }

  return (
    <form className="mj-card" onSubmit={handleSubmit} noValidate>
      <div className="mj-card__fields">
        {/* O nome do campo vai no placeholder para encurtar o form; o label
            continua no DOM, só que invisível, para leitores de tela. */}
        <label className="mj-field">
          <span className="mj-field__label">Nome completo</span>
          <input
            type="text"
            autoComplete="name"
            placeholder="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label className={`mj-field${telInvalid ? " mj-field--invalid" : ""}`}>
          <span className="mj-field__label">WhatsApp</span>
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="WhatsApp com DDD"
            value={tel}
            onChange={(e) => {
              setTel(maskPhone(e.target.value));
              setTelInvalid(false);
            }}
            onBlur={() => setTelInvalid(!!tel && !isValidPhone(tel))}
          />
          {telInvalid && <span className="mj-field__hint">Confira o DDD e o número.</span>}
        </label>

        <label className="mj-field">
          <span className="mj-field__label">E-mail</span>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="mj-field">
          <span className="mj-field__label">Instagram do escritório</span>
          <input
            type="text"
            autoComplete="off"
            placeholder="@ do Instagram do escritório"
            value={arroba}
            onChange={(e) => setArroba(e.target.value)}
          />
        </label>

        {/* Select, e não opções abertas: com elas o card ficava bem mais alto
            que a coluna dos passos. A opção vazia faz as vezes de placeholder. */}
        <label className="mj-field">
          <span className="mj-field__label">Faturamento mensal aproximado</span>
          <span className="mj-field__select">
            <select
              className={fat ? "" : "mj-field__select--empty"}
              value={fat}
              onChange={(e) => setFat(e.target.value)}
            >
              <option value="">Faturamento mensal aproximado</option>
              {faturamentoOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <svg className="mj-field__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>
      </div>

      {error && (
        <p className="mj-card__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="mj-btn mj-card__submit" disabled={submitting}>
        Agendar diagnóstico
        <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </button>

      <p className="mj-card__legal">
        Ao enviar, você concorda em receber contato da nossa equipe por e-mail ou WhatsApp.
        Seus dados estão 100% seguros.
      </p>
    </form>
  );
}
