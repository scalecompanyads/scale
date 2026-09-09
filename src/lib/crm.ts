import type { Tracking } from "@/lib/tracking";

type CrmWebhookPath = "contato" | "cases" | "blog" | "lp";

export async function postToCrmWebhook(path: CrmWebhookPath, payload: Record<string, unknown>) {
  const baseUrl = process.env.CRM_WEBHOOK_URL;
  const token = process.env.CRM_WEBHOOK_TOKEN;

  if (!baseUrl || !token) {
    console.error("CRM_WEBHOOK_URL/CRM_WEBHOOK_TOKEN não configurados no ambiente do site");
    return Response.json({ error: "Não foi possível enviar. Tente novamente." }, { status: 502 });
  }

  let res: Response;
  try {
    res = await fetch(`${baseUrl}/api/v1/webhooks/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Token": token,
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error(`Falha de rede ao chamar o webhook "${path}" do CRM`, error);
    return Response.json({ error: "Não foi possível enviar. Tente novamente." }, { status: 502 });
  }

  const data = await res.json().catch(() => null);

  if (res.status === 400) {
    return Response.json(
      { error: data?.error ?? "Preencha os campos obrigatórios." },
      { status: 400 }
    );
  }

  if (!res.ok) {
    // 401 (token inválido) e demais erros ficam no servidor — o visitante não precisa saber o motivo.
    console.error(`Webhook "${path}" do CRM retornou ${res.status}`, data);
    return Response.json({ error: "Não foi possível enviar. Tente novamente." }, { status: 502 });
  }

  return Response.json({ ok: true, lead: data }, { status: 201 });
}

export function cleanString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

/** O rastreio que o navegador MEDIU, lido do corpo da requisição para ser
 *  repassado ao CRM — a contraparte servidor de `capturarTracking()`
 *  (src/lib/tracking.ts). Ver AGENTS.md, "Rastreio é medido, não declarado".
 *
 *  Existe porque um campo de rastreio precisa atravessar TRÊS pontos para
 *  chegar ao CRM (o helper do navegador, o repasse daqui e o schema do
 *  webhook do outro lado), e o repasse é o ponto onde ele desaparece sem
 *  erro nenhum: `utm_content` e `utm_term` já morreram exatamente assim em
 *  /api/lead-lp. Com um único lugar montando o bloco, campo novo entra nos
 *  quatro formulários de uma vez em vez de entrar em três e esquecer o
 *  quarto.
 *
 *  `cleanString` em tudo: campo vazio vai como `undefined`, não como `""`.
 *  Um `lp` nulo diz "não sabemos"; um `lp` chutado diz uma mentira
 *  indistinguível da verdade. */
export function rastreioDoBody(body: unknown): Partial<Record<keyof Tracking, string>> {
  const b = body as Record<string, unknown> | null | undefined;
  return {
    pagina: cleanString(b?.pagina),
    pagina_url: cleanString(b?.pagina_url),
    referrer: cleanString(b?.referrer),
    utm_source: cleanString(b?.utm_source),
    utm_medium: cleanString(b?.utm_medium),
    utm_campaign: cleanString(b?.utm_campaign),
    utm_content: cleanString(b?.utm_content),
    utm_term: cleanString(b?.utm_term),
    gclid: cleanString(b?.gclid),
    fbclid: cleanString(b?.fbclid),
  };
}
