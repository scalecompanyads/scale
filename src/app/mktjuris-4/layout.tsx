import type { Metadata, Viewport } from "next";
import { pageOpenGraph } from "@/lib/og";

const title = "Seu marketing jurídico e comercial fechando mais contratos | Scale Company";
const description =
  "Marketing jurídico, tráfego pago, atendimento com IA, CRM e treinamento comercial para escritórios de advocacia. Fale com um especialista da Scale Company.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mktjuris-4" },
  openGraph: pageOpenGraph({ title, description, path: "/mktjuris-4" }),
  // Variante da /mktjuris modelada na estrutura de LP de assessoria (hero
  // clara, formulário logo na segunda dobra). LP de tráfego pago: destino de
  // anúncio, não de busca. Fica fora do índice (e do robots.txt, ver
  // src/app/robots.ts) como as demais variantes.
  robots: { index: false, follow: false },
};

// A página abre numa hero branca e segue em preto até o fim.
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function MktJuris4Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
