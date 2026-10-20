/* eslint-disable @next/next/no-img-element */
import { getImageProps } from "next/image";
import { legalLogos } from "@/data/legalLogos";
import { extraLogos, extraLogoBasePath } from "@/data/legalExtraLogos";

// Os mesmos logos de clientes das LPs /scale-advogados* (dados em
// src/data/, que são das LPs protegidas: aqui só se LÊ, nunca se edita).
// São logos brancos, feitos para fundo escuro — por isso a faixa mora numa
// dobra preta.
//
// `image2.webp` está na lista de legalLogos.ts mas o arquivo não existe em
// public/ (404 também nas LPs de origem). Fica de fora só aqui; a lista
// protegida não se edita.
const AUSENTES = new Set(["image2.webp"]);

const logos = [
  ...legalLogos.filter((logo) => !AUSENTES.has(logo.file)),
  ...extraLogos.map((logo) => ({ ...logo, src: `${extraLogoBasePath}/${logo.file}` })),
];

// Rolagem infinita só com CSS: a trilha tem a lista duas vezes e anda
// exatamente 50% da própria largura, então a segunda metade cai onde a
// primeira começou e o loop emenda sem salto. O espaço entre logos é
// padding de cada item (não `gap`), para que as duas metades tenham a mesma
// largura e os 50% batam ao pixel.
//
// <img> e não <Image>: cada logo tem uma proporção, e a faixa os mostra
// todos na mesma altura com largura automática. Mas o arquivo passa pelo
// otimizador (getImageProps): os originais somam 1,8 MB, com PNGs de até
// 3424 px e 354 KB para um logo exibido com no máximo 180x52 px. O srcset
// pede ~180 px vezes a densidade da tela, em AVIF/WebP. Sem width/height no
// <img>, para a proporção continuar sendo a do arquivo, como antes; o
// otimizador nunca amplia, então logo pequeno chega no tamanho original.
function logoSrc(src: string) {
  const {
    props: { srcSet, src: fallback },
  } = getImageProps({ src, alt: "", width: 180, height: 52, sizes: "180px", quality: 90 });
  return { srcSet, src: fallback };
}

export function LogoMarquee() {
  return (
    <div className="sv3-marquee">
      <ul className="sr-only">
        {logos.map((logo) => (
          <li key={logo.src}>{logo.alt}</li>
        ))}
      </ul>
      <div
        className="sv3-marquee__track"
        aria-hidden="true"
        style={{ "--sv3-marquee-dur": `${logos.length * 4.5}s` } as React.CSSProperties}
      >
        {[0, 1].map((copia) =>
          logos.map((logo) => (
            <div className="sv3-marquee__item" key={`${copia}-${logo.src}`}>
              <img {...logoSrc(logo.src)} sizes="180px" alt="" loading="lazy" decoding="async" />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
