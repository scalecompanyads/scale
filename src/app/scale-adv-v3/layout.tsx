import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { pageOpenGraph } from "@/lib/og";

// Manrope é a fonte desta LP inteira (títulos e texto). Carregada aqui, e não
// na raiz, para não pesar o resto do site. Variável: os títulos alternam do
// 300 ao 800 dentro da mesma frase.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: "variable",
});

const title = "Marketing jurídico que transforma leads em contratos | Scale Company";
const description =
  "Tráfego pago, tecnologia, inteligência artificial e treinamento comercial em uma operação completa para atrair oportunidades, organizar o atendimento e aumentar a capacidade de fechamento do seu escritório.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/scale-adv-v3" },
  openGraph: pageOpenGraph({ title, description, path: "/scale-adv-v3" }),
  // LP de tráfego pago: destino de anúncio, não de busca. Fica fora do índice
  // (e do robots.txt, ver src/app/robots.ts) como as demais variantes.
  robots: { index: false, follow: false },
};

// Valor inicial do theme-color (a hero é preta); <SectionThemeColor> troca o
// meta conforme a dobra em tela, já que a página alterna preto e branco.
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function ScaleAdvV3Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={manrope.variable}>{children}</div>;
}
