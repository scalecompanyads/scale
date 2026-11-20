import type { MetadataRoute } from "next";

// Rotas que nenhum crawler deve varrer: API, as LPs não indexadas e a
// página de apresentação /corus-credito.
const BLOQUEIO_GERAL = [
  "/api/",
  "/corus-credito",
  "/scale-advogados-2",
  "/scale-advogados-3",
  "/scale-advogados-topo",
  "/scale-advogados-live",
  "/scale-class",
  "/mktjuris",
  "/mktjuris-2",
  "/mktjuris-3",
  "/mktjuris-4",
  "/mktjuris-prev",
  "/parceria-alida-tiziane",
  "/scale-adv-v3",
];

// ---------------------------------------------------------------------------
// Curadoria do criativo automático da Meta
//
// `meta-externalads` é o crawler que a Meta usa para montar criativo de anúncio
// sozinha — é dele que sai o bloco "Mais de @perfil" embaixo do anúncio no
// Instagram. Ele abre a página de destino e serve qualquer <img> que encontrar.
// Diferente do `facebookexternalhit` (prévia de link no WhatsApp/Messenger, que
// a própria Meta documenta como podendo ignorar robots.txt), este respeita
// robots.txt.
//
// Para tirar uma imagem do alcance dele, acrescente o caminho na lista abaixo.
// Isso NÃO muda nada para o visitante: robots.txt só fala com robô, o navegador
// carrega a imagem normalmente. Pasta inteira: termine o caminho com "/".
//
// Depois de editar, force a Meta a reler a URL no Sharing Debugger
// (developers.facebook.com/tools/debug) — ela cacheia o que já raspou.
// ---------------------------------------------------------------------------
const FORA_DO_CRIATIVO_META = [
  // Prints de WhatsApp: são prova social dentro da LP, viram ruído no anúncio.
  "/scale-advogados/depoimentos-whatsapp/",
  // Arte de campanha de cliente — não deve circular como criativo nosso.
  "/scale-advogados/assets/arte-social-damas-lima.png",
  // Dumps de HTML antigos da LP: as mesmas imagens, sem página viva atrás.
  "/scale-advogados/index-original.html",
  "/scale-advogados/index-v2.html",
  "/scale-advogados/index-v3.html",
  "/scale-advogados/scale-company-premium.html",
  "/scale-advogados/scale-company-ultra-premium.html",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: BLOQUEIO_GERAL,
      },
      // Um crawler obedece só ao grupo mais específico que casa com o nome
      // dele, e ignora o "*" por completo — por isso o bloqueio geral precisa
      // ser repetido aqui dentro.
      {
        userAgent: "meta-externalads",
        allow: "/",
        disallow: [...BLOQUEIO_GERAL, ...FORA_DO_CRIATIVO_META],
      },
    ],
    sitemap: "https://www.scalecompany.com.br/sitemap.xml",
  };
}
