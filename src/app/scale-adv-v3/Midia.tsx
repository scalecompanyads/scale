import Image from "next/image";
import { VideoAmbiente } from "./VideoAmbiente";

// Espaço de imagem da página. Sem `src`, mostra um placeholder chapado com a
// descrição do que vai ali (é o que o time de design/foto lê para produzir a
// imagem); com `src`, vira a foto ocupando o mesmo espaço, sem mexer em layout.
// Para trocar um placeholder por foto real: passe `src` e `alt` no ponto de
// uso em page.tsx. O `label` pode ficar — ele não aparece quando há imagem.
// Com `video` (e `src` como poster), vira um vídeo mudo em loop, sem
// controles, que só carrega quando chega à tela.
//
// O pai precisa ter posição e tamanho (o componente preenche o pai inteiro).
export function Midia({
  label,
  src,
  alt = "",
  sizes,
  tom = "escuro",
  prioridade = false,
  posicao,
  video,
}: {
  /** O que a imagem definitiva deve mostrar. */
  label: string;
  src?: string;
  alt?: string;
  /** Largura em que a imagem aparece (atributo `sizes` do next/image). */
  sizes: string;
  /** Tom do placeholder, para combinar com a dobra. */
  tom?: "escuro" | "claro";
  /** Só para a imagem da hero (LCP). */
  prioridade?: boolean;
  /** object-position da foto, quando o enquadramento pedir. */
  posicao?: string;
  /** Vídeo decorativo (mudo, loop, sem controles). `src` vira o poster. */
  video?: string;
}) {
  if (video) {
    return <VideoAmbiente src={video} poster={src} />;
  }

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={90}
        priority={prioridade}
        className="sv3-midia"
        style={posicao ? { objectPosition: posicao } : undefined}
      />
    );
  }

  return (
    <div className={`sv3-ph sv3-ph--${tom}`} role="img" aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <span className="sv3-ph__label">{label}</span>
    </div>
  );
}
