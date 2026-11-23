"use client";

import { useState, useSyncExternalStore } from "react";
import { MAKE_WEBHOOK_URL, EXCEL_WEBHOOK_URL } from "@/lib/webhooks";
import { capturarTracking } from "@/lib/tracking";
import { digitsOnly, isValidPhone, maskPhone } from "@/lib/telefone";

// Formulário tradicional, na página (seção #formulario). Substituiu o de tela
// cheia herdado da /mktjuris-4, a pedido do usuário em 23/11/2026.
//
// Campos e envio são os mesmos de antes: os cinco campos padrão das LPs de
// tráfego, mais o voucher da parceria (opcional; se o link vier com
// ?voucher= ou ?cupom=, o campo já abre preenchido). O payload leva os mesmos
// values de faturamento (o Make mapeia por eles para o Monday) e o rastreio
// medido de capturarTracking(), nunca declarado (CLAUDE.md, "Rastreio é
// medido, não declarado"). Mudou o payload? Mude nos três destinos (Make,
// /api/lead-lp, planilha). O CRM ainda não guarda o voucher.
const faturamentoOptions = [
  { value: "menos_30k", label: "Menos de R$ 30 mil" },
  { value: "30_50k", label: "Entre R$ 30 mil e R$ 50 mil" },
  { value: "50_100k", label: "Entre R$ 50 mil e R$ 100 mil" },
  { value: "100k_plus", label: "Mais de R$ 100 mil" },
  { value: "prefiro_nao_informar", label: "Prefiro não informar" },
];

type Campo = "nome" | "tel" | "email" | "arroba" | "voucher" | "fat";
const ordem: Campo[] = ["nome", "tel", "email", "arroba", "voucher", "fat"];

function erroDe(campo: Campo, v: Record<Campo, string>): string {
  switch (campo) {
    case "nome":
      return v.nome.trim().length < 2 ? "Informe seu nome completo." : "";
    case "tel":
      return isValidPhone(v.tel) ? "" : "Informe um WhatsApp válido com DDD.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? "" : "Informe um e-mail válido.";
    case "arroba":
      return !v.arroba.trim() || v.arroba.trim() === "@" ? "Informe o @ do Instagram do escritório." : "";
    case "voucher":
      return v.voucher.trim().length > 40 ? "Confira o código do voucher." : "";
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
    voucher: v.voucher.trim().toUpperCase(),
    consentiuContato: true,
    origem: "parceria-alida-tiziane-inline",
    form_name: "parceria_alida_tiziane_lp",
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

// Voucher que já vem no link que a Alida mandou (?voucher= ou ?cupom=).
function voucherDaUrl(): string {
  try {
    const q = new URLSearchParams(window.location.search);
    return (q.get("voucher") || q.get("cupom") || "").trim().slice(0, 40);
  } catch {
    return "";
  }
}

// A URL não muda enquanto a página está aberta: nada a assinar.
const semAssinatura = () => () => {};

function Erro({ campo, msg }: { campo: Campo; msg?: string }) {
  return msg ? (
    <span className="pa-form__erro" id={`pa-f-${campo}-erro`}>
      {msg}
    </span>
  ) : null;
}

const VAZIO: Record<Campo, string> = { nome: "", tel: "", email: "", arroba: "", voucher: "", fat: "" };

export function FormularioInline() {
  const [v, setV] = useState<Record<Campo, string>>(VAZIO);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [enviado, setEnviado] = useState(false);

  // Voucher do link: lido da URL no cliente (no servidor, vazio, para o
  // HTML bater). Vale até a pessoa mexer no campo; daí em diante vale o
  // que ela digitou, mesmo que apague.
  const doLink = useSyncExternalStore(semAssinatura, voucherDaUrl, () => "");
  const [mexeuNoVoucher, setMexeuNoVoucher] = useState(false);
  const valores = mexeuNoVoucher ? v : { ...v, voucher: doLink };

  function muda(campo: Campo, valor: string) {
    const novo = campo === "tel" ? maskPhone(valor) : valor;
    if (campo === "voucher") setMexeuNoVoucher(true);
    setV((atual) => ({ ...atual, [campo]: novo }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: "" }));
  }

  function aoEnviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const novos: Partial<Record<Campo, string>> = {};
    for (const c of ordem) {
      const msg = erroDe(c, valores);
      if (msg) novos[c] = msg;
    }
    setErros(novos);
    const primeiro = ordem.find((c) => novos[c]);
    if (primeiro) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }
    enviar(valores);
    setEnviado(true);
  }

  if (enviado) {
    const primeiroNome = v.nome.trim().split(/\s+/)[0] || "";
    return (
      <div className="pa-form pa-form--ok" role="status">
        <span className="pa-form__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3>Recebemos seus dados{primeiroNome ? `, ${primeiroNome}` : ""}.</h3>
        <p>
          Em poucos minutos, em horário comercial, um especialista da Scale fala com você pelo
          WhatsApp para agendar o diagnóstico.
        </p>
      </div>
    );
  }

  const props = (campo: Campo) => ({
    id: `pa-f-${campo}`,
    name: campo,
    value: valores[campo],
    "aria-invalid": erros[campo] ? true : undefined,
    "aria-describedby": erros[campo] ? `pa-f-${campo}-erro` : undefined,
  });

  return (
    <form className="pa-form" noValidate onSubmit={aoEnviar}>
      <div className="pa-form__grade">
        <label className="pa-form__campo pa-form__campo--inteiro">
          <span>Nome completo</span>
          <input {...props("nome")} type="text" autoComplete="name" autoCapitalize="words" placeholder="Seu nome" onChange={(e) => muda("nome", e.target.value)} />
          <Erro campo="nome" msg={erros.nome} />
        </label>

        <label className="pa-form__campo">
          <span>WhatsApp</span>
          <input {...props("tel")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="(11) 99999-9999" onChange={(e) => muda("tel", e.target.value)} />
          <Erro campo="tel" msg={erros.tel} />
        </label>

        <label className="pa-form__campo">
          <span>E-mail</span>
          <input {...props("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="nome@escritorio.com.br" onChange={(e) => muda("email", e.target.value)} />
          <Erro campo="email" msg={erros.email} />
        </label>

        <label className="pa-form__campo">
          <span>Instagram do escritório</span>
          <input {...props("arroba")} type="text" autoComplete="off" autoCapitalize="none" autoCorrect="off" placeholder="@seuescritorio" onChange={(e) => muda("arroba", e.target.value)} />
          <Erro campo="arroba" msg={erros.arroba} />
        </label>

        <label className="pa-form__campo">
          <span>
            Voucher da Alida <small>(opcional)</small>
          </span>
          <input {...props("voucher")} type="text" autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} maxLength={40} placeholder="Código do voucher" className="pa-form__voucher" onChange={(e) => muda("voucher", e.target.value)} />
          <Erro campo="voucher" msg={erros.voucher} />
        </label>

        <label className="pa-form__campo pa-form__campo--inteiro">
          <span>Faturamento mensal do escritório</span>
          <select {...props("fat")} onChange={(e) => muda("fat", e.target.value)} className={v.fat ? undefined : "is-vazio"}>
            <option value="" disabled>
              Selecione uma faixa
            </option>
            {faturamentoOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Erro campo="fat" msg={erros.fat} />
        </label>
      </div>

      <button type="submit" className="pa-btn pa-form__enviar">
        Fale com um especialista
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
      <p className="pa-form__legal">
        Ao enviar, você concorda em receber contato da nossa equipe por e-mail ou WhatsApp.
      </p>
    </form>
  );
}
