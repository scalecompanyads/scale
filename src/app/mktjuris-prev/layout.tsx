import type { Metadata, Viewport } from "next";
import { pageOpenGraph } from "@/lib/og";

const title = "Seu marketing jurídico e comercial fechando mais contratos | Scale Company";
const description =
  "Marketing jurídico, tráfego pago, atendimento com IA, CRM e treinamento comercial para advogados previdenciários. Solicite um diagnóstico com a Scale Company.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mktjuris-prev" },
  openGraph: pageOpenGraph({ title, description, path: "/mktjuris-prev" }),
  // Variante da /mktjuris-4 com hero escura e sem o sócio. LP de tráfego
  // pago: destino de anúncio, não de busca. Fica fora do índice (e do robots.txt, ver
  // src/app/robots.ts) como as demais variantes.
  robots: { index: false, follow: false },
};

// A página abre numa hero preta (a faixa clara vem só na segunda dobra).
export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function MktJurisPrevLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
