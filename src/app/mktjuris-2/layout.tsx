import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { pageOpenGraph } from "@/lib/og";

// Roboto é só do título desta LP; o texto segue na Inter do root layout.
// Carregada aqui, e não na raiz, para não pesar o resto do site.
const roboto = Roboto({
  variable: "--font-roboto",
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
  // Variante de copy da /mktjuris (mesmo layout, discurso de "somos
  // completos"). LP de tráfego pago: destino de anúncio, não de busca. Fica fora do índice
  // (e do robots.txt, ver src/app/robots.ts) como as demais variantes.
  robots: { index: false, follow: false },
};

// Cromo do navegador no celular: o Safari pinta a barra de cima com o
// theme-color e usa a mesma cor para tingir a barra translúcida de baixo.
// Este é só o valor inicial (a hero é preta): a LP alterna dobras pretas e
// brancas, e <SectionThemeColor> (page.tsx) troca o meta pela dobra em
// tela. O resto do site é branco e não declara nada, então fica só aqui.
// O fundo do canvas (o "elástico" do scroll) é tratado no CSS da página.
export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function MktJuris2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={roboto.variable}>{children}</div>;
}
