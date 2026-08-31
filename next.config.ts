import type { NextConfig } from "next";

/**
 * Redirects do site WordPress antigo.
 *
 * Critério: 301 SÓ onde existe destino de fato equivalente. Redirecionar em
 * massa para a home é contraproducente — o Google trata redirect irrelevante
 * como soft 404, não passa autoridade, e ainda atrasa a limpeza do índice.
 * As páginas de outros nichos (odontologia, restaurantes, eventos) e as LPs de
 * campanha encerradas seguem em 404 de propósito: não têm equivalente hoje.
 *
 * Levantado em 30/08/2026 via Wayback Machine + verificação de status ao vivo.
 * A lista definitiva de 404 com tráfego real está no Search Console
 * (Indexação → Páginas → "Não encontrada (404)") — vale reconferir lá.
 */
const legacyRedirects = [
  // LPs antigas de marketing jurídico → página de serviços (mesmo tema).
  { source: "/marketing-juridico-w6", destination: "/servicos" },
  { source: "/marketing-juridico-w6-2", destination: "/servicos" },
  { source: "/marketing-juridico-w78", destination: "/servicos" },
  { source: "/marketing-juridico-w6-form-up", destination: "/servicos" },
  { source: "/marketing-juridico-w7-form-up", destination: "/servicos" },
  // Página de criação de site → serviço correspondente hoje.
  { source: "/website", destination: "/servicos/landing-pages" },
  // "Link na bio": ainda recebe cliques de redes sociais.
  { source: "/pagina-de-links", destination: "/" },
];

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return legacyRedirects.map((redirect) => ({ ...redirect, permanent: true }));
  },
};

export default nextConfig;
