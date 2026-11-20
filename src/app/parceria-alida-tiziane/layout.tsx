import type { Metadata, Viewport } from "next";
import { pageOpenGraph } from "@/lib/og";

const title = "Parceria Alida Tiziane e Scale Company | Marketing jurídico e comercial";
const description =
  "Indicação da Alida Tiziane: marketing jurídico, tráfego pago, atendimento com IA, CRM e treinamento comercial para escritórios de advocacia. Use seu voucher no cadastro.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/parceria-alida-tiziane" },
  openGraph: pageOpenGraph({ title, description, path: "/parceria-alida-tiziane" }),
  // LP da parceria com a Alida Tiziane (modelada na /mktjuris-4). Destino do
  // link que ela envia, não de busca: fora do índice (e do robots.txt, ver
  // src/app/robots.ts) como as demais LPs.
  robots: { index: false, follow: false },
};

// A página abre numa hero branca e segue em preto até o fim.
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function ParceriaAlidaTizianeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
