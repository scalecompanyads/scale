import Image, { getImageProps } from "next/image";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import { ChatAtendimento } from "./ChatAtendimento";
import { FeedbackBento, type Print } from "./FeedbackBento";
import { HeroFundo } from "./HeroFundo";
import { KanbanGestao } from "./KanbanGestao";
import { CtaButton, LeadModalProvider } from "./LeadModal";
import { LogoMarquee } from "./LogoMarquee";
import { Midia } from "./Midia";
import { SectionThemeColor } from "./SectionThemeColor";
import { VideoDepoimentos } from "./VideoDepoimentos";
import "./scale-adv-v3.css";

// /scale-adv-v3 — LP de tráfego, versão sóbria. Dobras alternando preto e
// branco; todos os botões abrem o mesmo modal de formulário (LeadModal.tsx).
//
// Imagens: cada <Midia> sem `src` é um placeholder com a descrição da foto
// que vai ali. Para publicar a foto, passe `src` e `alt` no próprio <Midia>.
// Trocou uma foto já publicada? Troque o NOME do arquivo junto (o otimizador
// guarda por URL durante 31 dias — ver o comentário em mktjuris/page.tsx).
//
// Títulos: <strong> sobe para o peso 800 e <em> desce para o 300 em itálico.
// É a variação de peso e estilo dentro da frase; não há outra ênfase.

const etapas: {
  titulo: string;
  texto: string;
  imagem: string;
  video?: string;
  poster?: string;
  /** Interface animada no lugar da imagem: conversa (ChatAtendimento) ou
   *  quadro do CRM (KanbanGestao). */
  ui?: "chat" | "kanban";
}[] = [
  {
    titulo: "Atração",
    texto: "Campanhas e criativos desenvolvidos para alcançar pessoas com demandas jurídicas relevantes.",
    imagem: "Anúncio do escritório rodando no Instagram e no Google",
    // Original de 8,9 MB (1080x1920, com áudio) recodificado para 720x1280,
    // sem áudio, H.264 crf 27, faststart: 1,26 MB.
    video: "/scale-adv-v3/atracao-anuncio.mp4",
    poster: "/images/scale-adv-v3/atracao-anuncio-poster.webp",
  },
  {
    titulo: "Conversão",
    texto: "Landing pages de alto padrão que geram confiança e facilitam o primeiro contato.",
    imagem: "Landing page de cliente, no celular e no desktop",
    // Gravação de tela de 21,8 MB (1080x2344, com áudio) recodificada para
    // 720x1562, sem áudio, H.264 crf 27, faststart: 3,17 MB.
    video: "/scale-adv-v3/conversao-landing-page.mp4",
    poster: "/images/scale-adv-v3/conversao-landing-page-poster.webp",
  },
  {
    titulo: "Atendimento",
    texto: "Inteligência artificial e automações auxiliando nas primeiras interações com o potencial cliente.",
    imagem: "Conversa de WhatsApp com a IA fazendo o primeiro atendimento",
    ui: "chat",
  },
  {
    titulo: "Gestão",
    texto: "CRM próprio para acompanhar oportunidades, responsáveis e etapas do atendimento.",
    imagem: "Captura real do CRM da Scale: funil de oportunidades",
    ui: "kanban",
  },
  {
    titulo: "Fechamento",
    texto: "Orientação e treinamento comercial para melhorar a condução das oportunidades até a contratação.",
    imagem: "Treinamento comercial com a equipe de um escritório",
    // Mesmo arquivo de public/scale-advogados/assets/comercial-gabriel.mp4
    // (1,95 MB, 1080x1920, com áudio), copiado para cá em vez de apontar para
    // a pasta das LPs protegidas. Recodificado para 720x1280, sem áudio,
    // H.264 crf 30 (o original já vinha comprimido: crf 27 só tirava 2%),
    // faststart: 1,35 MB.
    video: "/scale-adv-v3/fechamento-comercial.mp4",
    poster: "/images/scale-adv-v3/fechamento-comercial-poster.webp",
  },
];

// Cada célula tem um estado (o ícone) e um texto curto que o explica.
// - sim: o modelo entrega.
// - alerta: pode entregar, mas depende do plano contratado.
// - nao: fora do escopo de uma gestão de tráfego.
// Gestão de campanhas é o serviço da agência de tráfego, então ali os dois
// lados levam check: o comparativo é entre modelos de serviço, não um ataque
// a concorrente. Os textos da agência falam do que é comum no modelo
// ("nem sempre", "geralmente"), nunca de que ninguém entrega.
// `nota` marca a linha com asterisco, explicado abaixo da tabela.
type Estado = "sim" | "alerta" | "nao";

const comparativo: {
  item: string;
  nota?: boolean;
  convencional: { estado: Estado; texto: string };
  scale: string;
}[] = [
  {
    item: "Gestão de campanhas",
    convencional: { estado: "sim", texto: "É o serviço principal" },
    scale: "Google Ads e Meta Ads com foco em contrato",
  },
  {
    item: "Landing pages estratégicas",
    convencional: { estado: "alerta", texto: "Nem sempre inclusa nos planos" },
    scale: "Páginas de alto padrão, feitas para converter",
  },
  {
    item: "Criativos estáticos e em vídeo",
    convencional: { estado: "alerta", texto: "Varia conforme o plano; vídeo costuma ser à parte" },
    scale: "Estáticos, vídeos e clone digital com IA",
  },
  {
    item: "CRM próprio com IA",
    nota: true,
    convencional: { estado: "nao", texto: "Geralmente fora do escopo" },
    scale: "Integrado às campanhas e ao atendimento",
  },
  {
    item: "Apoio ao atendimento inicial",
    convencional: { estado: "nao", texto: "O lead é entregue e o atendimento fica com o escritório" },
    scale: "IA e automações nas primeiras interações",
  },
  {
    item: "Treinamento comercial",
    convencional: { estado: "nao", texto: "Não costuma fazer parte do serviço" },
    scale: "Condução, objeções e fechamento",
  },
  {
    item: "Foco no mercado jurídico",
    convencional: { estado: "alerta", texto: "Nem sempre especializada no jurídico" },
    scale: "Mais de 6 anos dedicados à advocacia",
  },
];

// Prints de WhatsApp já publicados na /mktjuris (mesmos arquivos, mesma
// curadoria: o 05 repete o 02 e o 10 expõe dado sensível de terceiros).
// `area` é a célula do bento (CSS, "Bento dos feedbacks"): r = retrato,
// q = quase quadrado, p = paisagem.
const prints: Print[] = [
  { area: "r1", file: "01.png", w: 851, h: 1849, alt: "Grupo Scale Company / Venturoti Monteiro: cinco contratos fechados no mês" },
  { area: "q1", file: "03.png", w: 1245, h: 1263, alt: "Bertoldi Advogados Associados: 21 leads fechados com contrato assinado em um mês e duas semanas" },
  { area: "r2", file: "04.png", w: 851, h: 1849, alt: "Cliente relata seis contratos previdenciários e dois trabalhistas fechados no mês" },
  { area: "p1", file: "02.png", w: 1942, h: 809, alt: "Erika, Oliveira e Lima: seis contratos assinados na primeira quinzena e cinco na segunda" },
  { area: "r3", file: "07.png", w: 851, h: 1849, alt: "Grupo SC | RestituiIR: contrato de R$ 144 mil fechado com lead vindo do Google" },
  { area: "q2", file: "08.png", w: 1183, h: 1181, alt: "Relatório semanal: 33 leads, 7 agendamentos e 4 fechamentos somando R$ 74.310" },
  { area: "r4", file: "09.png", w: 851, h: 1849, alt: "Valentin Perin Advocacia: ação de cerca de R$ 105 mil vinda das campanhas" },
  { area: "p2", file: "06.png", w: 1729, h: 910, alt: "Dra. Thalyta Celino: contratos de R$ 4.800 e R$ 2.400, fechamento no mesmo dia do contato" },
];

// Fotos reais dos sócios, as mesmas do institucional (src/components/Founders.tsx).
const pessoas = [
  { nome: "Gabriel Dias", cargo: "Cofundador", foto: "/socios/gabriel-dias.png" },
  { nome: "Pedro Clark", cargo: "Cofundador", foto: "/socios/pedro-clark.png" },
  { nome: "Leonardo Carmo", cargo: "Operações, Marketing e Tecnologia", foto: "/socios/leonardo-carmo.png" },
  { nome: "Samuel Alves", cargo: "Head de Vendas", foto: "/socios/samuel-alves.png" },
];

const passos = [
  {
    titulo: "Diagnóstico estratégico",
    texto: "Entendemos a área de atuação, o posicionamento, os objetivos e os gargalos comerciais do escritório.",
  },
  {
    titulo: "Planejamento e implementação",
    texto: "Estruturamos campanhas, páginas, criativos, tecnologia e processos adequados à operação.",
  },
  {
    titulo: "Ativação e acompanhamento",
    texto: "Colocamos a estratégia em operação, acompanhamos os indicadores e identificamos oportunidades de melhoria.",
  },
  {
    titulo: "Otimização contínua",
    texto: "Ajustamos a aquisição e apoiamos a evolução da rotina comercial com base nos resultados observados.",
  },
];

// Respostas apoiadas no que as LPs da Scale já afirmam (15 dias para ir ao
// ar, Provimento 205/2021 da OAB, áreas atendidas). Valide com o comercial
// antes de mudar qualquer promessa.
const perguntas = [
  {
    pergunta: "A Scale atende advogados de todas as áreas?",
    resposta:
      "Atendemos as principais áreas com demanda digital: previdenciário, trabalhista, família e sucessões, criminal, empresarial, tributário, imobiliário e cível. No diagnóstico avaliamos se a área e a região do escritório têm demanda para a estratégia.",
  },
  {
    pergunta: "O escritório precisa ter uma equipe comercial?",
    resposta:
      "Não é pré-requisito. A operação é desenhada para a estrutura que o escritório tem hoje: a IA e as automações cuidam das primeiras interações, o CRM organiza quem precisa de retorno e o treinamento comercial prepara quem atende, seja o próprio advogado ou uma equipe.",
  },
  {
    pergunta: "Como funciona o treinamento comercial?",
    resposta:
      "É orientação prática para quem conduz os atendimentos: primeiro contato, acompanhamento, contorno de objeções e fechamento, ajustados à área do escritório e acompanhados pelos indicadores do CRM.",
  },
  {
    pergunta: "O CRM e os recursos de IA estão incluídos?",
    resposta:
      "O CRM com IA é um produto da Scale, assinado à parte. Quem assina tem o CRM integrado às campanhas e às páginas, com os recursos de IA nas primeiras interações e no acompanhamento dos leads.",
  },
  {
    pergunta: "Quanto preciso investir em anúncios?",
    resposta:
      "Depende da área, da região e da meta de contratos do escritório. O investimento em mídia é dimensionado no diagnóstico estratégico, junto com o escopo da operação.",
  },
  {
    pergunta: "Em quanto tempo a operação começa a funcionar?",
    resposta:
      "A implementação completa leva até 15 dias para ir ao ar: campanhas, páginas, criativos, CRM e automações. Os primeiros leads chegam nas primeiras semanas de anúncios ativos; o tempo até o contrato assinado varia com a área e o ticket do escritório.",
  },
  {
    pergunta: "Como a Scale trabalha com as diretrizes de publicidade da OAB?",
    resposta:
      "Toda a comunicação (anúncios, páginas, criativos e mensagens automáticas) segue o caráter informativo e sóbrio exigido pelo Provimento 205/2021. Nada vai ao ar sem a validação e a aprovação do escritório.",
  },
  {
    pergunta: "Existe acompanhamento e suporte durante o contrato?",
    resposta:
      "Sim. A operação é acompanhada durante todo o contrato: monitoramos os indicadores, ajustamos campanhas e páginas e apoiamos a evolução da rotina comercial com base nos resultados.",
  },
];

const redes = [
  { label: "Instagram", href: "https://www.instagram.com/scalecompany_/", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://br.linkedin.com/company/scale-company-br", Icon: LinkedInIcon },
  { label: "Facebook", href: "https://www.facebook.com/p/Scale-Company-100083140584010/", Icon: FacebookIcon },
  { label: "YouTube", href: "https://www.youtube.com/@scalecompanyassessoria", Icon: YouTubeIcon },
];

// Foto da hero com direção de arte: a horizontal (16:10) no desktop e a
// vertical (≈4:5) no celular, na mesma media query que muda o quadro no CSS
// (max-width: 699px). O <picture> faz o navegador baixar só uma. É o LCP da
// página: carrega já. Trocou uma foto? Troque o NOME do arquivo junto (cache
// de 31 dias do otimizador, ver mktjuris/page.tsx).
const HERO_MOBILE = "(max-width: 699px)";

function HeroFoto() {
  const comum = {
    alt: "Gabriel Dias, Pedro Clark e Leonardo Carmo, sócios da Scale Company, no escritório",
    quality: 90,
  };
  const {
    props: { srcSet: celular },
  } = getImageProps({
    ...comum,
    src: "/images/scale-adv-v3/hero-socios-mobile.jpg",
    width: 1077,
    height: 1329,
    sizes: "100vw",
  });
  const {
    props: { srcSet: desktop, ...resto },
  } = getImageProps({
    ...comum,
    src: "/images/scale-adv-v3/hero-socios.jpg",
    width: 1545,
    height: 966,
    sizes: "(min-width: 1100px) 1024px, 100vw",
  });

  return (
    <picture>
      <source media={HERO_MOBILE} srcSet={celular} />
      <source srcSet={desktop} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- o alt vem em `resto` */}
      <img {...resto} className="sv3-hero__foto" loading="eager" fetchPriority="high" decoding="async" />
    </picture>
  );
}

// Mesma direção de arte da hero, para os cards: uma imagem no desktop e
// outra no celular (max-width: 699px), o navegador baixa só a que usa. A
// imagem preenche o pai (cover), como o <Midia>.
function FotoArte({
  desktop,
  celular,
  alt,
  sizes,
}: {
  desktop: { src: string; w: number; h: number };
  celular: { src: string; w: number; h: number };
  alt: string;
  sizes: string;
}) {
  const {
    props: { srcSet: srcCelular },
  } = getImageProps({ alt, quality: 90, src: celular.src, width: celular.w, height: celular.h, sizes: "100vw" });
  const {
    props: { srcSet: srcDesktop, ...resto },
  } = getImageProps({ alt, quality: 90, src: desktop.src, width: desktop.w, height: desktop.h, sizes });
  return (
    <picture>
      <source media={HERO_MOBILE} srcSet={srcCelular} />
      <source srcSet={srcDesktop} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- o alt vem em `resto` */}
      <img {...resto} className="sv3-foto-arte" loading="lazy" decoding="async" />
    </picture>
  );
}

function Eyebrow({ children, escuro = false }: { children: React.ReactNode; escuro?: boolean }) {
  return <p className={`sv3-eyebrow${escuro ? " sv3-eyebrow--dark" : ""}`}>{children}</p>;
}

const ROTULO_ESTADO: Record<Estado, string> = {
  sim: "Incluso:",
  alerta: "Depende do plano:",
  nao: "Não incluso:",
};

/** Célula do comparativo: ícone do estado + texto que o explica. O rótulo do
 *  estado vai só para leitores de tela (na tela, o ícone diz isso). */
function Marca({ estado, texto }: { estado: Estado; texto: string }) {
  return (
    <>
      <span className={`sv3-mark sv3-mark--${estado}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {estado === "sim" ? <path d="M20 6 9 17l-5-5" /> : null}
          {estado === "nao" ? <path d="M6 6l12 12M18 6 6 18" /> : null}
          {estado === "alerta" ? <path d="M12 7v6M12 17h.01" /> : null}
        </svg>
      </span>
      <span className="sv3-mark__texto">
        <span className="sr-only">{ROTULO_ESTADO[estado]} </span>
        {texto}
      </span>
    </>
  );
}

export default function ScaleAdvV3Page() {
  return (
    <LeadModalProvider>
      <main className="sv3-page">
        {/* 01 — Hero */}
        <section className="sv3-hero" aria-labelledby="sv3-hero-title">
          <HeroFundo />

          <div className="sv3-hero__content sv3-wrap">
            <div className="sv3-hero__main">
              {/* A logo abre o bloco, logo acima da etiqueta. */}
              <Image
                src="/images/scale-logo.png"
                alt="Scale Company"
                width={584}
                height={182}
                sizes="140px"
                loading="eager"
                className="sv3-hero__logo"
              />
              <Eyebrow>Marketing jurídico especializado</Eyebrow>
              <h1 id="sv3-hero-title" className="sv3-hero__title">
                <span className="sv3-soft">Advogado, implemente o</span> sistema completo de captação,{" "}
                <em>do Lead</em> ao <strong>Contrato Fechado.</strong>
              </h1>
              <p className="sv3-hero__sub">
                A Scale une tráfego pago, tecnologia, inteligência artificial e treinamento comercial
                em uma operação completa para atrair oportunidades, organizar atendimentos e aumentar
                a capacidade de fechamento do seu escritório.
              </p>
              <CtaButton>Solicitar diagnóstico estratégico</CtaButton>
            </div>

            {/* Quadro grande abaixo do botão: começa na primeira tela e segue
                abaixo da dobra, puxando a rolagem. */}
            <div className="sv3-hero__visual">
              <HeroFoto />
            </div>
          </div>
        </section>

        {/* 02 — Autoridade imediata */}
        <section className="sv3-sec sv3-sec--dark sv3-auth" aria-labelledby="sv3-auth-title">
          <div className="sv3-wrap sv3-split">
            <h2 id="sv3-auth-title" className="sv3-title sv3-title--md">
              Mais de <strong>700 escritórios</strong> já passaram pela Scale.{" "}
              <em>Hoje, quase 150 advogados seguem crescendo ao nosso lado.</em>
            </h2>
            <p className="sv3-lead">
              São mais de seis anos desenvolvendo estratégias de marketing e processos de aquisição
              para o mercado jurídico, com conhecimento construído na operação de escritórios de
              diferentes áreas de atuação.
            </p>
          </div>
          <LogoMarquee />
        </section>

        {/* 03 — Quebra de paradigma */}
        <section className="sv3-sec sv3-sec--light" aria-labelledby="sv3-problema-title">
          <div className="sv3-wrap">
            <div className="sv3-head">
              <Eyebrow escuro>O gargalo</Eyebrow>
              <h2 id="sv3-problema-title" className="sv3-title sv3-title--xl">
                De que adianta receber <em>dezenas de contatos</em> se o seu escritório{" "}
                <strong>não está preparado para fechá-los?</strong>
              </h2>
              <p className="sv3-lead sv3-lead--dark">
                Gerar oportunidades é apenas o começo. Sem agilidade no atendimento, organização do
                funil e uma abordagem comercial bem estruturada, potenciais contratos podem se perder
                antes mesmo da primeira reunião.
              </p>
            </div>

            <div className="sv3-contrast">
              <article className="sv3-contrast__card sv3-contrast__card--comum">
                <div className="sv3-contrast__media">
                  <Midia
                    label="Celular com mensagens de leads sem resposta, notificações acumuladas"
                    src="/images/scale-adv-v3/gargalo-cenario-comum.png"
                    alt="Jornada do lead sem estrutura: anúncio, lead, duas horas de espera, cliente irritado e lead perdido"
                    sizes="(min-width: 1400px) 660px, (min-width: 900px) 45vw, 100vw"
                    tom="claro"
                  />
                </div>
                <div className="sv3-contrast__body">
                  <p className="sv3-tag">O cenário comum</p>
                  <p className="sv3-contrast__text">
                    O anúncio gera o contato, mas o lead demora a ser atendido, não recebe
                    acompanhamento e acaba esfriando.
                  </p>
                </div>
              </article>

              <article className="sv3-contrast__card sv3-contrast__card--scale">
                <div className="sv3-contrast__media">
                  <Midia
                    label="Equipe do escritório atendendo com o CRM aberto na tela"
                    src="/images/scale-adv-v3/gargalo-proposta-scale.webp"
                    alt="Campanha, CRM, atendimento inicial, acompanhamento e treinamento comercial encaixados como peças de um quebra-cabeça"
                    sizes="(min-width: 1400px) 660px, (min-width: 900px) 45vw, 100vw"
                  />
                </div>
                <div className="sv3-contrast__body">
                  <p className="sv3-tag sv3-tag--blue">A proposta da Scale</p>
                  <p className="sv3-contrast__text">
                    Campanha, CRM, atendimento inicial, acompanhamento e treinamento comercial
                    trabalhando de maneira integrada.
                  </p>
                </div>
              </article>
            </div>

            <p className="sv3-closing sv3-closing--centro">
              O objetivo não é simplesmente aumentar a quantidade de conversas.{" "}
              <strong>É criar um processo capaz de transformar oportunidades em negócios.</strong>
            </p>
          </div>
        </section>

        {/* 04 — Método Scale */}
        <section className="sv3-sec sv3-sec--dark" aria-labelledby="sv3-metodo-title">
          <div className="sv3-wrap">
            <div className="sv3-head sv3-head--split">
              <div>
                <Eyebrow>Método Scale</Eyebrow>
                <h2 id="sv3-metodo-title" className="sv3-title">
                  <em>Da primeira visualização do anúncio à assinatura do contrato.</em>{" "}
                  <strong>Uma operação conectada em cada etapa.</strong>
                </h2>
              </div>
              <p className="sv3-lead">
                Sua estratégia de aquisição não pode depender de ferramentas isoladas ou de processos
                improvisados. A Scale conecta os pontos mais importantes da jornada comercial.
              </p>
            </div>
          </div>

          <ol className="sv3-flow">
            {etapas.map((etapa, i) => (
              <li className="sv3-flow__step" key={etapa.titulo}>
                <div className="sv3-flow__top">
                  <span className="sv3-flow__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sv3-flow__line" aria-hidden="true" />
                </div>
                <h3 className="sv3-flow__title">{etapa.titulo}</h3>
                <div className={`sv3-flow__media${etapa.ui ? " sv3-flow__media--ui" : ""}`}>
                  {etapa.ui === "chat" ? (
                    <ChatAtendimento />
                  ) : etapa.ui === "kanban" ? (
                    <KanbanGestao />
                  ) : (
                  <Midia
                    label={etapa.imagem}
                    video={etapa.video}
                    src={etapa.poster}
                    sizes="(min-width: 1100px) 20vw, (min-width: 700px) 40vw, 78vw"
                  />
                  )}
                </div>
                <p className="sv3-flow__text">{etapa.texto}</p>
              </li>
            ))}
          </ol>

          <div className="sv3-wrap sv3-center-cta">
            <CtaButton>Quero essa operação no meu escritório</CtaButton>
          </div>
        </section>

        {/* 05 — Diferenciais */}
        <section className="sv3-sec sv3-sec--light" aria-labelledby="sv3-dif-title">
          <div className="sv3-wrap">
            <div className="sv3-head">
              <Eyebrow escuro>Diferenciais</Eyebrow>
              <h2 id="sv3-dif-title" className="sv3-title sv3-title--xl">
                Três frentes. <strong>Uma única operação</strong> <em>trabalhando pelo seu escritório.</em>
              </h2>
            </div>

            <div className="sv3-pillars">
              <article className="sv3-pillar sv3-pillar--wide">
                <div className="sv3-pillar__media sv3-pillar__media--tec">
                  <FotoArte
                    desktop={{ src: "/images/scale-adv-v3/tecnologia-ecossistema.jpg", w: 2035, h: 1084 }}
                    celular={{ src: "/images/scale-adv-v3/tecnologia-ecossistema-mobile.png", w: 1672, h: 941 }}
                    alt="Ecossistema da Scale: anúncios, contatos e leads, relatórios, IA e automação, CRM com funil de vendas, WhatsApp e treinamentos conectados à plataforma"
                    sizes="(min-width: 1400px) 1360px, 100vw"
                  />
                </div>
                <div className="sv3-pillar__panel">
                  <p className="sv3-pillar__num">01 / Tecnologia</p>
                  <h3 className="sv3-pillar__title">
                    Um CRM próprio com inteligência artificial <strong>trabalhando pelo seu comercial.</strong>
                  </h3>
                  <p className="sv3-pillar__text">
                    Centralize suas oportunidades, acompanhe cada etapa do atendimento e utilize
                    recursos de IA para agilizar as primeiras interações e apoiar o acompanhamento
                    dos leads.
                  </p>
                </div>
              </article>

              <article className="sv3-pillar">
                <div className="sv3-pillar__media">
                  <Midia
                    label="Bastidor de gravação: advogado em estúdio, câmera e luz; ou peças de landing page e anúncios"
                    src="/images/scale-adv-v3/comunicacao-criativos-lp-3.png"
                    alt="Anúncios criados pela Scale para escritórios de advocacia ao redor de um notebook com a landing page de um cliente"
                    sizes="(min-width: 1400px) 680px, (min-width: 900px) 50vw, 100vw"
                    posicao="center top"
                  />
                </div>
                <div className="sv3-pillar__panel">
                  <p className="sv3-pillar__num">02 / Comunicação</p>
                  <h3 className="sv3-pillar__title">
                    Uma estrutura criativa <strong>à altura da imagem do seu escritório.</strong>
                  </h3>
                  <p className="sv3-pillar__text">
                    Landing pages de alto padrão, anúncios estáticos, produções em vídeo e clones
                    digitais com IA para ampliar a presença do advogado, mantendo sua identidade e
                    posicionamento.
                  </p>
                </div>
              </article>

              <article className="sv3-pillar">
                <div className="sv3-pillar__media">
                  <Midia
                    label="Treinamento comercial: consultor da Scale com a equipe de um escritório"
                    src="/images/scale-adv-v3/inteligencia-comercial-2.png"
                    alt="Treinamentos da Scale em vídeo no iPad, no iMac e no app do celular, com aulas como Técnicas para Gravar Ads, Operando o Lex CRM e WhatsApp que Converte"
                    sizes="(min-width: 1400px) 680px, (min-width: 900px) 50vw, 100vw"
                    posicao="center top"
                  />
                </div>
                <div className="sv3-pillar__panel">
                  <p className="sv3-pillar__num">03 / Inteligência comercial</p>
                  <h3 className="sv3-pillar__title">
                    Não basta atrair o cliente certo. <strong>É preciso saber conduzir a negociação.</strong>
                  </h3>
                  <p className="sv3-pillar__text">
                    A Scale oferece treinamento e direcionamento comercial para ajudar sua equipe a
                    atender com mais segurança, contornar objeções e aproveitar melhor cada
                    oportunidade recebida.
                  </p>
                </div>
              </article>
            </div>

            <div className="sv3-strip">
              <p className="sv3-strip__text">
                Tudo isso sustentado por <strong>mais de seis anos de experiência</strong> e uma
                operação especializada no mercado jurídico.
              </p>
              <CtaButton>Solicitar diagnóstico</CtaButton>
            </div>
          </div>
        </section>

        {/* 06 — Comparativo */}
        <section className="sv3-sec sv3-sec--dark" aria-labelledby="sv3-comp-title">
          <div className="sv3-wrap">
            <div className="sv3-head">
              <Eyebrow>Comparativo</Eyebrow>
              <h2 id="sv3-comp-title" className="sv3-title sv3-title--xl">
                Enquanto algumas agências param no lead, <strong>a Scale acompanha o que acontece depois dele.</strong>
              </h2>
              <p className="sv3-lead">
                A diferença entre contratar uma gestão de anúncios isolada e estruturar uma operação
                integrada de aquisição.
              </p>
            </div>

            <div className="sv3-table" role="table" aria-label="Agência de tráfego convencional comparada à Scale Company">
              <div className="sv3-table__row sv3-table__row--head" role="row">
                <span role="columnheader" className="sv3-table__item">
                  <span className="sr-only">Entrega</span>
                </span>
                <span role="columnheader" className="sv3-table__conv">Agência de tráfego convencional</span>
                <span role="columnheader" className="sv3-table__scale">
                  {/* Logo no lugar do nome: a escura sobre o branco da coluna
                      (desktop), a clara sobre o preto da seção (celular). */}
                  <Image
                    src="/images/scale-logo-about.png"
                    alt="Scale Company"
                    width={584}
                    height={182}
                    sizes="110px"
                    className="sv3-table__logo sv3-table__logo--escura"
                  />
                  <Image
                    src="/images/scale-logo.png"
                    alt=""
                    width={584}
                    height={182}
                    sizes="110px"
                    className="sv3-table__logo sv3-table__logo--clara"
                  />
                </span>
              </div>
              {comparativo.map((linha) => (
                <div className="sv3-table__row" role="row" key={linha.item}>
                  <span role="rowheader" className="sv3-table__item">
                    <span>
                      {linha.item}
                      {linha.nota ? <sup className="sv3-table__ast">*</sup> : null}
                    </span>
                  </span>
                  <span role="cell" className="sv3-table__conv">
                    <Marca estado={linha.convencional.estado} texto={linha.convencional.texto} />
                  </span>
                  <span role="cell" className="sv3-table__scale">
                    <Marca estado="sim" texto={linha.scale} />
                  </span>
                </div>
              ))}
            </div>
            <p className="sv3-table__nota">* CRM é um produto Scale, assinado à parte.</p>

            <div className="sv3-comp-close">
              <p className="sv3-closing sv3-closing--dark">
                Você não precisa contratar ferramentas e fornecedores desconectados para cada etapa.{" "}
                <strong>Precisa de uma estratégia em que todas essas frentes trabalhem para o mesmo objetivo.</strong>
              </p>
              <CtaButton>Solicitar diagnóstico estratégico</CtaButton>
            </div>
          </div>
        </section>

        {/* 07 — Resultados e depoimentos */}
        <section className="sv3-sec sv3-sec--light" aria-labelledby="sv3-res-title">
          <div className="sv3-wrap">
            <div className="sv3-head sv3-head--split">
              <div>
                <Eyebrow escuro>Resultados</Eyebrow>
                <h2 id="sv3-res-title" className="sv3-title">
                  Mais importante do que o que prometemos <strong>é o que nossos clientes têm a contar.</strong>
                </h2>
              </div>
              <p className="sv3-lead sv3-lead--dark">
                Conheça experiências reais de escritórios que implementaram estratégias de aquisição
                com a Scale.
              </p>
            </div>

            <VideoDepoimentos />

            {/* Case com contexto: dados do case publicado em /cases/vinicio-rodrigues. */}
            <article className="sv3-case">
              <div className="sv3-case__media">
                <Midia
                  label="Foto do Dr. Vinício Rodrigues no escritório"
                  src="/images/scale-adv-v3/case-dr-vinicio.jpg"
                  alt="Dr. Vinício Rodrigues, advogado de Direito de Família"
                  sizes="(min-width: 1400px) 640px, (min-width: 900px) 45vw, 100vw"
                  posicao="center 18%"
                />
              </div>
              <div className="sv3-case__body">
                <p className="sv3-tag sv3-tag--blue">Case · Direito de Família</p>
                <h3 className="sv3-case__title">
                  Dr. Vinício Rodrigues Advocacia: <em>previsibilidade sem depender de indicações.</em>
                </h3>
                <dl className="sv3-case__facts">
                  <div>
                    <dt>Desafio</dt>
                    <dd>
                      Gerar oportunidades de forma constante, alcançando pessoas com demanda urgente
                      de divórcio, guarda e pensão, sem sacrificar a qualidade dos contatos.
                    </dd>
                  </div>
                  <div>
                    <dt>Estratégia</dt>
                    <dd>
                      Landing page orientada à conversão, Google Ads para buscas de alta intenção e
                      Meta Ads para públicos segmentados em guarda compartilhada.
                    </dd>
                  </div>
                </dl>
                <div className="sv3-case__nums">
                  <div>
                    <span className="sv3-case__num">5</span>
                    <span className="sv3-case__cap">contratos fechados</span>
                  </div>
                  <div>
                    <span className="sv3-case__num">R$ 10,5 mil+</span>
                    <span className="sv3-case__cap">em honorários</span>
                  </div>
                  <div>
                    <span className="sv3-case__num">1º mês</span>
                    <span className="sv3-case__cap">de operação</span>
                  </div>
                </div>
              </div>
            </article>

            <div className="sv3-prints-head">
              <h3 className="sv3-subtitle">
                Feedbacks <em>espontâneos</em>
              </h3>
              <p className="sv3-small">Mensagens enviadas por clientes nos grupos de acompanhamento.</p>
            </div>
          </div>

          <div className="sv3-wrap">
            <FeedbackBento prints={prints} />
          </div>
        </section>

        {/* 08 — Os rostos por trás da Scale */}
        <section className="sv3-sec sv3-sec--dark" aria-labelledby="sv3-team-title">
          <div className="sv3-wrap">
            <div className="sv3-head sv3-head--centro">
              <Eyebrow>Quem somos</Eyebrow>
              <h2 id="sv3-team-title" className="sv3-title sv3-title--xl">
                Por trás de cada estratégia, existe uma empresa de verdade.
                <br />
                <em>E pessoas comprometidas com o crescimento do seu escritório.</em>
              </h2>
              <p className="sv3-lead">
                Conheça quem está à frente da Scale Company e a estrutura responsável por desenvolver
                e acompanhar nossas operações.
              </p>
            </div>

            <ul className="sv3-team sv3-team--centro">
              {pessoas.map((p) => (
                <li className="sv3-person" key={p.nome}>
                  <div className="sv3-person__photo">
                    <Image
                      src={p.foto}
                      alt={p.nome}
                      fill
                      sizes="(min-width: 1000px) 24vw, (min-width: 600px) 45vw, 90vw"
                      quality={90}
                      className="sv3-person__img"
                    />
                  </div>
                  <p className="sv3-person__name">{p.nome}</p>
                  <p className="sv3-person__role">{p.cargo}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 09 — Processo de implementação */}
        <section className="sv3-sec sv3-sec--light" aria-labelledby="sv3-proc-title">
          <div className="sv3-wrap sv3-process">
            <div className="sv3-process__aside">
              <Eyebrow escuro>Implementação</Eyebrow>
              <h2 id="sv3-proc-title" className="sv3-title">
                Uma estrutura completa de aquisição, <strong>com um caminho claro para começar.</strong>
              </h2>
              <div className="sv3-process__media">
                <Midia
                  label="Reunião de diagnóstico: time da Scale com um advogado, por vídeo ou presencial"
                  // Original de 21,7 MB (1440x1080, com áudio) recodificado
                  // para 1280x960, sem áudio, H.264 crf 28, faststart: 2,46 MB.
                  video="/scale-adv-v3/implementacao-call.mp4"
                  src="/images/scale-adv-v3/implementacao-call-poster.webp"
                  sizes="(min-width: 900px) 40vw, 100vw"
                  tom="claro"
                />
              </div>
            </div>

            <ol className="sv3-steps">
              {passos.map((passo, i) => (
                <li className="sv3-steps__item" key={passo.titulo}>
                  <span className="sv3-steps__num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="sv3-steps__title">{passo.titulo}</h3>
                    <p className="sv3-steps__text">{passo.texto}</p>
                  </div>
                </li>
              ))}
              <li className="sv3-steps__cta">
                <CtaButton>Começar pelo diagnóstico</CtaButton>
              </li>
            </ol>
          </div>
        </section>

        {/* 10 — Perguntas frequentes */}
        <section className="sv3-sec sv3-sec--dark" aria-labelledby="sv3-faq-title">
          <div className="sv3-wrap sv3-faq">
            <div className="sv3-faq__aside">
              <Eyebrow>Perguntas frequentes</Eyebrow>
              <h2 id="sv3-faq-title" className="sv3-title">
                O que os escritórios <em>perguntam antes</em> de <strong>começar.</strong>
              </h2>
              <CtaButton>Falar com a Scale</CtaButton>
            </div>

            <div className="sv3-faq__list">
              {perguntas.map((item) => (
                <details className="sv3-faq__item" key={item.pergunta}>
                  <summary className="sv3-faq__q">
                    <span>{item.pergunta}</span>
                    <span className="sv3-faq__icon" aria-hidden="true" />
                  </summary>
                  <p className="sv3-faq__a">{item.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11 — Encerramento */}
        <section className="sv3-sec sv3-sec--light sv3-final-sec" aria-labelledby="sv3-final-title">
          <div className="sv3-wrap">
            <div className="sv3-final">
              <div className="sv3-final__media">
                <Midia
                  label="Foto ampla do escritório da Scale com a equipe; imagem de fechamento"
                  src="/images/scale-adv-v3/final-equipe.avif"
                  alt=""
                  sizes="(min-width: 1400px) 1360px, 100vw"
                  posicao="center 35%"
                />
              </div>
              <div className="sv3-final__content">
                <Eyebrow>O próximo passo</Eyebrow>
                <h2 id="sv3-final-title" className="sv3-title sv3-title--final">
                  Seu escritório já tem capacidade para atender mais clientes.{" "}
                  <strong>Agora precisa de uma estrutura para chegar até eles e convertê-los.</strong>
                </h2>
                <p className="sv3-lead">
                  Descubra como a metodologia da Scale pode conectar marketing, tecnologia e
                  inteligência comercial aos objetivos de crescimento do seu escritório.
                </p>
                <div className="sv3-final__cta">
                  <CtaButton>Solicitar meu diagnóstico</CtaButton>
                  <p className="sv3-small sv3-small--dark">
                    Converse com nossa equipe e entenda quais soluções fazem sentido para sua operação.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rodapé: sem menu (LP de tráfego não abre portas para fora do funil). */}
        <footer className="sv3-footer">
          <div className="sv3-wrap">
            <div className="sv3-footer__top">
              <Image
                src="/images/scale-logo.png"
                alt="Scale Company"
                width={584}
                height={182}
                sizes="150px"
                className="sv3-footer__logo"
              />
              <div className="sv3-footer__col">
                <p>Av. Hugo Musso · Praia da Costa · Vila Velha, ES · 29101-280</p>
                <a href="mailto:contato@scalecompany.com.br">contato@scalecompany.com.br</a>
                <a href="tel:+5522997647844">(22) 99764-7844</a>
              </div>
              <ul className="sv3-footer__social">
                {redes.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sv3-footer__bottom">
              <span>© {new Date().getFullYear()} Scale Company · CNPJ 44.021.911/0001-70 ·{" "}
                <span className="sv3-footer__razao">DIGITAL DAYS LTDA</span></span>
              <div className="sv3-footer__legal">
                <a href="/politica-de-privacidade">Política de privacidade</a>
                <a href="/termos-de-uso">Termos de uso</a>
              </div>
            </div>
          </div>
        </footer>

        <SectionThemeColor />
      </main>
    </LeadModalProvider>
  );
}
