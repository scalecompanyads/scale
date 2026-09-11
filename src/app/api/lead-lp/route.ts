import { cleanString, postToCrmWebhook } from "@/lib/crm";

// O que o CRM grava de um lead de LP sai todo do rastreio MEDIDO que vai no
// payload: a origem é o canal lido da UTM (`origemMedida` em lib/origens.ts
// do CRM — `Meta Ads`, `Bio Insta`, `Google Ads`... e `Outros` sem UTM), o
// tipo é `LP`, e a coluna LP é o caminho tirado de `pagina_url`. Nada aqui
// nomeia a página: LP nova não precisa de entrada em lugar nenhum — precisa
// que os links dos anúncios dela carreguem as UTMs, senão cai em `Outros`,
// que não é recorte de quadro nenhum.
//
// Até 01/09/2026 esta rota mandava um rótulo por rota (`LP — Scale Advogados
// 3`) que o CRM gravava como origem; o vocabulário foi aposentado lá. O
// campo `origem` continua no payload só porque o schema do webhook
// (`landingPageLeadSchema`, lib/api/schemas/webhooks.ts) ainda o exige como
// string não vazia — sem ele o webhook responde 400 e o lead some do CRM.
// O CRM não lê o valor. Quando o schema o tornar opcional, ele sai daqui.
const ORIGEM_VESTIGIAL = "LP";

// The browser still posts directly to Make for Monday. This route is a
// second, server-authenticated delivery to the CRM, so its secret never
// reaches the visitor and neither destination depends on the other.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const nome = cleanString(body?.nome);
  const whatsapp = cleanString(body?.telefoneDigits) ?? cleanString(body?.telefone);
  const email = cleanString(body?.email);
  const pagina = cleanString(body?.pagina);
  const paginaUrl = cleanString(body?.pagina_url);

  if (!nome || !whatsapp || !email) {
    return Response.json({ error: "Nome, WhatsApp e e-mail são obrigatórios." }, { status: 400 });
  }

  return postToCrmWebhook("lp", {
    nome,
    whatsapp,
    email,
    instagram: cleanString(body?.perfilArroba),
    faturamento_mensal: cleanString(body?.faturamentoLabel) ?? cleanString(body?.faturamento),
    origem: ORIGEM_VESTIGIAL,
    pagina,
    pagina_url: paginaUrl,
    referrer: cleanString(body?.referrer),
    utm_source: cleanString(body?.utm_source),
    utm_medium: cleanString(body?.utm_medium),
    utm_campaign: cleanString(body?.utm_campaign),
    // utm_content e utm_term chegavam do navegador e morriam aqui: o Make
    // levava os dois para o Monday (colunas "Criativo" e "Público") e o CRM
    // ficava com a linha de atribuição pela metade. Era literalmente "no
    // Monday chega, aqui não".
    utm_content: cleanString(body?.utm_content),
    utm_term: cleanString(body?.utm_term),
    gclid: cleanString(body?.gclid),
    fbclid: cleanString(body?.fbclid),
  });
}
