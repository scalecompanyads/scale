import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  src?: string;
};

/**
 * Duas variantes, ambas PNG: `scale-logo.png` (texto branco, para header
 * escuro) e `scale-logo-about.png` (texto preto, para header claro).
 *
 * Por que PNG e não o SVG: os `.svg` são um PNG de 1080x268 embrulhado em SVG,
 * e como SVG o next/image não os otimiza — passavam direto, 120KB, para um logo
 * exibido a 36px de altura.
 *
 * Os PNGs não são o raster bruto: são o recorte que os SVGs de fato desenhavam
 * — crop (249,47)→(833,229), extraído das matrizes dos `<pattern>`. A variante
 * escura reproduz a máscara alpha preenchida de preto com o símbolo composto
 * por cima. Ambos conferidos pixel a pixel contra o render dos SVGs originais:
 * zero divergência. Extrair o raster inteiro dá um logo com proporção errada.
 *
 * Os .svg continuam em public/ porque as LPs de tráfego os referenciam, e elas
 * não podem ser alteradas (ver CLAUDE.md).
 */
export default function Logo({
  className = "",
  src = "/images/scale-logo.png",
}: LogoProps) {
  return (
    <Link href="/" aria-label="Ir para a página inicial da Scale Company" className="flex items-center">
      <Image
        src={src}
        alt="Scale Company"
        width={584}
        height={182}
        priority
        className={`h-9 w-auto ${className}`}
      />
    </Link>
  );
}
