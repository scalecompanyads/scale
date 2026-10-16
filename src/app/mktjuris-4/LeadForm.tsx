"use client";

import { useState } from "react";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";

// Os cinco campos padrão das LPs de tráfego, com os mesmos values e labels
// de faturamento da /mktjuris: o Make mapeia por eles para o Monday, e mudar
// aqui quebra a coluna lá. O envio é o mesmo (Make, /api/lead-lp, planilha)
// e a origem vem medida de capturarTracking(), nunca declarada (CLAUDE.md,
// "Rastreio é medido, não declarado").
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
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (nome.trim().length < 2) {
      setError("Informe seu nome completo.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (!isValidPhone(tel)) {
      setError("Informe um WhatsApp válido com DDD, ex: (11) 99999-9999.");
      setTelInvalid(true);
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
      origem: "mktjuris-4-inline",
      form_name: "mktjuris_4_lp",
      criadoEm: new Date().toISOString(),
      ...capturarTracking(),
    };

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
      <div className="m4-form m4-form--ok" role="status">
        <span className="m4-form__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <p className="m4-form__ok-titulo">Recebemos seus dados.</p>
        <p className="m4-form__ok-texto">
          Em poucos minutos, em horário comercial, um especialista da Scale fala com você pelo
          WhatsApp para agendar o diagnóstico.
        </p>
      </div>
    );
  }

  return (
    <form className="m4-form" onSubmit={handleSubmit} noValidate>
      <label className="m4-campo">
        <span className="sr-only">Nome completo</span>
        <input
          type="text"
          autoComplete="name"
          placeholder="Qual é o seu nome completo?"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </label>

      <label className="m4-campo">
        <span className="sr-only">E-mail</span>
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Qual seu melhor e-mail?"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label className={`m4-campo m4-campo--tel${telInvalid ? " m4-campo--erro" : ""}`}>
        <span className="sr-only">WhatsApp</span>
        <span className="m4-campo__ddi" aria-hidden="true">
          <svg viewBox="0 0 20 14">
            <rect width="20" height="14" rx="1.5" fill="#1f9d4c" />
            <path d="M10 2.2 17.4 7 10 11.8 2.6 7Z" fill="#f6d33b" />
            <circle cx="10" cy="7" r="2.7" fill="#24358f" />
          </svg>
          +55
        </span>
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Qual seu WhatsApp?"
          value={tel}
          onChange={(e) => {
            setTel(maskPhone(e.target.value));
            setTelInvalid(false);
          }}
          onBlur={() => setTelInvalid(!!tel && !isValidPhone(tel))}
        />
      </label>

      <label className="m4-campo">
        <span className="sr-only">Instagram do escritório</span>
        <input
          type="text"
          autoComplete="off"
          placeholder="Qual o @ do Instagram do escritório?"
          value={arroba}
          onChange={(e) => setArroba(e.target.value)}
        />
      </label>

      <label className="m4-campo m4-campo--select">
        <span className="sr-only">Faturamento mensal do escritório</span>
        <select
          className={fat ? "" : "m4-campo__vazio"}
          value={fat}
          onChange={(e) => setFat(e.target.value)}
        >
          <option value="">Qual o faturamento mensal do escritório?</option>
          {faturamentoOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg className="m4-campo__seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </label>

      {error && (
        <p className="m4-form__erro" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="m4-form__enviar">
        Falar com especialista
      </button>
    </form>
  );
}
