import Image, { getImageProps } from "next/image";
import { DepoimentosSection } from "./DepoimentosSection";
import { FaqSection } from "./FaqSection";
import { LeadForm } from "./LeadForm";
import { LpFooter } from "./LpFooter";
import { MotorSection } from "./MotorSection";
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

const numeros = [
  "+700 clientes",
  "+ de 100M em honorários gerados",
  "+ de 98% de taxa de satisfação",
  "Implementação mais rápida do mercado",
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
    titulo: "Mapeamento de Cenário",
    descricao:
      "Preencha os dados ao lado com atenção. Usamos essas informações para avaliar se o seu escritório tem o perfil e a estrutura necessários para rodar a nossa tecnologia.",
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
    titulo: "Reunião Estratégica",
    descricao:
      "Em poucos minutos (em horário comercial), um de nossos especialistas fará contato. Vamos agendar a reunião onde desenharemos o plano exato para encher sua agenda nos próximos 15 dias.",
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
      <div className="mj-form__grid">
        {/* O título da dobra abre a coluna da esquerda, alinhado com os passos e
            com o formulário ao lado (no desktop; no celular fica centralizado
            como os títulos das outras dobras). */}
        <div className="mj-form__aside">
          <div className="mj-form__head">
            <h2 id="mj-form-title" className="mj-form__title">
              Solicite Seu Plano de Captação Personalizado
            </h2>
            <p className="mj-form__sub">
              Responda rapidamente às perguntas abaixo para que nosso time entenda o gargalo
              atual do seu escritório e prepare o projeto da sua nova engrenagem de clientes.
            </p>
          </div>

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
        </div>

        <LeadForm />
      </div>
    </section>
  );
}

export default function MktJurisPage() {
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

          {/* Sem <br/> forçado: a head tem 71 caracteres e quebra em 3 ou 4
              linhas conforme a largura; o text-wrap: balance do CSS equilibra.
              Só o destaque não se parte (white-space: nowrap no accent). */}
          <h1 id="mj-hero-title" className="mj-hero__title">
            Transforme Seu Escritório em uma{" "}
            <span className="mj-hero__accent">Máquina Previsível</span> de Novos Contratos
          </h1>

          <p className="mj-hero__sub">
            Advogado, pare de começar todo mês do zero. Conheça o{" "}
            <strong>Método Scale de Marketing Jurídico</strong>, validado por{" "}
            <strong>+200 escritórios</strong>, criado para uma operação contínua de geração de
            novos contratos.
          </p>

          <a href="#formulario" className="mj-btn mj-hero__cta">
            Quero Captar mais clientes
            <CtaIcon />
          </a>

          <p className="mj-hero__note">
            Seu escritório 24h com uma máquina de novos clientes
          </p>
        </div>

        <HeroBands />
      </section>

      <FormSection />
      <MotorSection />
      <DepoimentosSection />
      <TeamSection />
      <FaqSection />
      <LpFooter />

      {/* Cor das barras do Safari seguindo a dobra em tela; não renderiza nada. */}
      <SectionThemeColor />
    </main>
  );
}
