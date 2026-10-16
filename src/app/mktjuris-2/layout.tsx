import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { pageOpenGraph } from "@/lib/og";

// Manrope em toda a página (títulos finos em caixa alta e texto): sem
// serifa, geométrica, com eixo de peso de 200 a 800. Carregada aqui, e não
// na raiz, para não pesar o resto do site.
const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
});

const title = "Toda a captação de clientes do seu escritório, feita por uma empresa só | Scale Company";
const description =
  "Marketing jurídico, tráfego pago, atendimento com IA, CRM, treinamento comercial e clone digital para escritórios de advocacia. Do anúncio ao contrato de honorários assinado.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mktjuris-2" },
  openGraph: pageOpenGraph({ title, description, path: "/mktjuris-2" }),
  // Variante da /mktjuris (tecnologia e visual sofisticado). LP de tráfego
  // pago: destino de anúncio, não de busca. Fica fora do índice (e do
  // robots.txt, ver src/app/robots.ts) como as demais variantes.
  robots: { index: false, follow: false },
};

// A página abre e fecha em preto; <SectionThemeColor> (page.tsx) troca o
// meta pela dobra em tela, inclusive sobre as dobras claras.
export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function MktJuris2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={manrope.variable}>{children}</div>;
}
