import Image, { getImageProps } from "next/image";
import { DepoimentosSection } from "./DepoimentosSection";
import { DiaSection } from "./DiaSection";
import { FaqSection } from "./FaqSection";
import { LeadForm } from "./LeadForm";
import { LpFooter } from "./LpFooter";
import { SectionThemeColor } from "./SectionThemeColor";
import { TeamSection } from "./TeamSection";
import "./mktjuris.css";

// Art direction: a foto de desktop (pessoa à direita, texto por cima da área
// desfocada) e a de mobile (pessoa centralizada, texto abaixo) são arquivos
// diferentes. O <picture> escolhe pela mesma media query que muda o layout
// no CSS — se uma mudar, a outra precisa acompanhar.
//
// Trocou uma foto? Troque o NOME do arquivo junto. O otimizador de imagem
// guarda a versão otimizada pela URL por 31 dias (`minimumCacheTTL` no
// next.config.ts), na edge da Vercel e no navegador de quem já abriu a
// página: substituir o arquivo mantendo o nome deixa a foto antiga no ar por
// um mês para essas pessoas. Foi o que aconteceu em 11/09/2026 com a de
// desktop, daí o "-2".
const DESKTOP_MEDIA = "(min-width: 1024px) and (orientation: landscape)";

function HeroPicture() {
  const common = { alt: "", sizes: "100vw", quality: 90 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: "/images/desktop-mktjuris-2.png",
    width: 1920,
    height: 1080,
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: "/images/mobile-mktjuris.png",
    width: 950,
    height: 1080,
  });

  return (
    <picture className="mj-hero__media">
      <source media={DESKTOP_MEDIA} srcSet={desktop} />
      <source srcSet={mobile} />
      {/* É o LCP da página: carrega já, sem esperar o lazy loading. */}
      <img {...rest} alt="" loading="eager" fetchPriority="high" decoding="async" />
    </picture>
  );
}

// Nesta variante as faixas alternam o que a Scale entrega com os números
// da /mktjuris: a mensagem é "tudo em um lugar só".
const numeros = [
  "Marketing jurídico",
  "Tráfego pago",
  "Atendimento com IA",
  "CRM",
  "Treinamento comercial",
  "Clone digital",
  "+700 clientes",
  "+ de 100M em honorários gerados",
];

// Cada faixa repete a lista um número par de vezes: a animação desloca a
// trilha em exatamente 50%, e a segunda metade é cópia da primeira, então o
// loop emenda sem salto. Seis vezes cobre monitores largos com folga.
const REPETICOES = 6;

function BandTrack() {
  return (
    <div className="mj-band__track">
      {Array.from({ length: REPETICOES }, (_, rep) =>
        numeros.map((texto) => (
          <span className="mj-band__item" key={`${rep}-${texto}`}>
            {texto}
            <span className="mj-band__sep">✦</span>
          </span>
        )),
      )}
    </div>
  );
}

function HeroBands() {
  return (
    <>
      {/* Leitores de tela recebem a lista uma vez; as faixas são decoração. */}
      <ul className="sr-only">
        {numeros.map((texto) => (
          <li key={texto}>{texto}</li>
        ))}
      </ul>
      <div className="mj-hero__bands" aria-hidden="true">
        <div className="mj-band">
          <BandTrack />
        </div>
        <div className="mj-band mj-band--reverse">
          <BandTrack />
        </div>
      </div>
    </>
  );
}

function CtaIcon() {
  return (
    <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

const passos = [
  {
    titulo: "Você preenche o formulário",
    descricao:
      "Com essas informações entendemos o tamanho do seu escritório e como ele consegue clientes hoje.",
    // Alvo: mapear e mirar o cenário.
    icone: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </>
    ),
  },
  {
    titulo: "Um especialista chama você",
    descricao:
      "Em poucos minutos (em horário comercial), falamos com você pelo WhatsApp para marcar a reunião. Nela você recebe o plano do seu escritório, pronto para começar em até 15 dias.",
    // Calendário com check: a reunião agendada.
    icone: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
        <path d="m9 15.5 2 2 4-4" />
      </>
    ),
  },
];

function FormSection() {
  return (
    <section className="mj-form" id="formulario" aria-labelledby="mj-form-title">
      <div className="mj-form__head">
        <h2 id="mj-form-title" className="mj-form__title">
          Solicite o diagnóstico da captação do seu escritório
        </h2>
        <p className="mj-form__sub">
          Responda cinco perguntas rápidas. Um especialista analisa como o seu escritório consegue
          clientes hoje e mostra o que falta para crescer.
        </p>
      </div>

      {/* Duas colunas no desktop: os dois passos à esquerda, o formulário à
          direita, nivelados no topo e na base (os passos esticam para fechar
          na altura do formulário). */}
      <div className="mj-form__grid">
        <ol className="mj-steps">
          {passos.map((passo) => (
            <li className="mj-panel mj-steps__item" key={passo.titulo}>
              <span className="mj-steps__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {passo.icone}
                </svg>
              </span>
              <h3 className="mj-steps__title">{passo.titulo}</h3>
              <p className="mj-steps__text">{passo.descricao}</p>
            </li>
          ))}
        </ol>

        <LeadForm />
      </div>
    </section>
  );
}

export default function MktJuris2Page() {
  return (
    <main className="mj-page">
      <section className="mj-hero" aria-labelledby="mj-hero-title">
        <HeroPicture />

        <div className="mj-hero__content">
          <Image
            src="/images/scale-logo.png"
            alt="Scale Company"
            width={176}
            height={55}
            loading="eager"
            className="mj-hero__logo"
          />

          {/* Sem <br/> forçado: a head tem 72 caracteres e quebra em 3 ou 4
              linhas conforme a largura; o text-wrap: balance do CSS equilibra.
              Só o destaque não se parte (white-space: nowrap no accent). */}
          <h1 id="mj-hero-title" className="mj-hero__title">
            Toda a captação de clientes do seu escritório, feita por{" "}
            <span className="mj-hero__accent">uma empresa só</span>.
          </h1>

          <p className="mj-hero__sub">
            Marketing jurídico, tráfego pago, atendimento com IA, CRM, treinamento comercial e até
            um clone seu para os vídeos. A Scale cuida de tudo,{" "}
            <strong>do anúncio ao contrato de honorários assinado</strong>. Mais de{" "}
            <strong>200 escritórios de advocacia</strong> já trabalham assim.
          </p>

          <a href="#formulario" className="mj-btn mj-hero__cta">
            Quero a Scale no meu escritório
            <CtaIcon />
          </a>

          <p className="mj-hero__note">
            Implementação completa em até 15 dias
          </p>
        </div>

        <HeroBands />
      </section>

      <FormSection />
      <DiaSection />
      <DepoimentosSection />
      <TeamSection />
      <FaqSection />
      <LpFooter />

      {/* Cor das barras do Safari seguindo a dobra em tela; não renderiza nada. */}
      <SectionThemeColor />
    </main>
  );
}
