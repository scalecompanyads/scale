/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { legalLogos } from "@/data/legalLogos";
import { extraLogos, extraLogoBasePath } from "@/data/legalExtraLogos";
import { DepoimentosCarrossel, PessoasCirculos } from "./Casos";
import { FormularioTypeform } from "./FormularioTypeform";
import { GoogleAdsLogo, MetaLogo, WhatsAppLogo } from "./Plataformas";
import "./mktjuris-prev.css";

// /mktjuris-prev: a /mktjuris-4 com a hero escura e centralizada (sem o
// sócio): animação do anúncio ao contrato acima do título, carrossel de
// logos abaixo do botão, e a segunda dobra (situações) numa faixa clara.
// O resto segue a /mktjuris-4 (cases, "tem tudo", IA, plataformas, números,
// FAQ). Cores, logo e cases são os da
// Scale; todo número e todo case aqui já é afirmado em outra página da
// Scale (faixas da /mktjuris, FAQ, /cases/vinicio-rodrigues).
//
// Todo botão aponta para #formulario e abre o formulário em tela cheia
// (FormularioTypeform). Não há formulário na página: o navegador do Meta
// rolava até ele sozinho quando a página abria pelo anúncio.

function Cta({ claro }: { claro?: boolean }) {
  return (
    <div className={`mp-cta${claro ? " mp-cta--claro" : ""}`}>
      <a href="#formulario" className="mp-btn">
        Solicite um diagnóstico
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </a>
      <p className="mp-cta__nota">*Cadastro gratuito em apenas 30s.</p>
    </div>
  );
}

const promessas = [
  "Atraia mais clientes previdenciários a um custo menor",
  "Feche mais contratos previdenciários",
  "IA triando seus clientes 24h",
];

const situacoes = [
  {
    titulo: "Seu escritório previdenciário depende 100% de indicação para crescer?",
    texto: "Mês bom e mês ruim dependem de qual cliente lembrou de você. Sem um canal próprio, não há como planejar contratação nem meta.",
    icone: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6",
  },
  {
    titulo: "Já trocou de agência mais de uma vez?",
    texto: "Cada troca recomeça do zero, e nenhuma delas entendia de direito previdenciário nem respondia pelo contrato assinado.",
    icone: "M4 7h13l-3-3M20 17H7l3 3",
  },
  {
    titulo: "Você investe em anúncio no escuro?",
    texto: "O dinheiro sai todo mês, mas ninguém mostra quantos clientes viraram reunião e quantas reuniões viraram contrato.",
    icone: "M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7ZM4 4l16 16",
  },
  {
    titulo: "Os clientes chegam, mas não viram contrato?",
    texto: "Resposta demorada, triagem manual de quem tem direito ao benefício e nenhum processo comercial: o cliente esfria antes de alguém falar com ele.",
    icone: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM9 12h.01M12 12h.01M15 12h.01",
  },
  {
    titulo: "Seu tempo vai para a operação, não para os processos do INSS?",
    texto: "Postar, responder, cobrar retorno e controlar planilha: o sócio vira gerente de marketing sem ter pedido o cargo.",
    icone: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
];

const servicos = [
  { titulo: "Estratégia e\u00a0posicionamento", texto: "Diagnóstico do escritório, dos benefícios em que você atua e do cliente ideal antes de qualquer anúncio ir ao ar." },
  { titulo: "Tráfego pago no Google e no Instagram", texto: "Campanhas para quem já procura advogado para aposentadoria, BPC/LOAS ou benefício negado pelo INSS, com orçamento acompanhado semana a semana." },
  { titulo: "Landing pages e criativos", texto: "Páginas feitas para converter e artes e vídeos no tom sóbrio que o Provimento 205/2021 da OAB exige." },
  { titulo: "Atendimento e triagem com IA 24h", texto: "Cada cliente respondido em segundos, a qualquer hora. Só quem tem perfil para o benefício chega ao WhatsApp do escritório." },
  { titulo: "CRM do primeiro contato ao contrato", texto: "Cada cliente acompanhado em um painel: de onde veio, em que etapa está e quanto virou em honorários." },
  { titulo: "Treinamento comercial", texto: "Roteiro, abordagem e acompanhamento para a sua equipe transformar a conversa com o cliente em contrato assinado." },
  { titulo: "Clone digital", texto: "Seus vídeos criados com IA a partir da sua imagem e da sua voz, sem você precisar gravar toda semana." },
];

// Ícones da órbita: o que a IA faz na operação. Desenhos próprios, nada de
// marca de terceiro.
const orbita = [
  { nome: "Atendimento no WhatsApp", d: "M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" },
  { nome: "Triagem automática", d: "M4 5h16l-6 7v6l-4 2v-8L4 5Z" },
  { nome: "Clone digital", d: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4" },
  { nome: "CRM", d: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" },
  { nome: "Anúncios no Google", d: "M11 4a7 7 0 1 0 4.9 12L20 20M8 11h6" },
  { nome: "Anúncios no Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" },
  { nome: "Relatórios", d: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { nome: "Criativos com IA", d: "M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8ZM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9Z" },
];

// Etapas da animação acima do título da hero.
const fluxo = [
  { nome: "Anúncio", d: "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12" },
  { nome: "IA", d: "M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" },
  { nome: "CRM", d: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" },
  { nome: "Contrato", d: "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5ZM14 3v5h5M9 14l2 2 4-4" },
];

const destaques = [
  {
    titulo: "Marketing e comercial integrados",
    texto: "Do anúncio ao contrato de honorários assinado, com um time só respondendo pelo resultado.",
    icone: "M4 12h6l2-5 3 10 2-5h3",
  },
  {
    titulo: "+700 clientes e +R$ 100 mi em honorários",
    texto: "Escritórios de todo o Brasil, do previdenciário às demais áreas do direito, já rodam a operação com a Scale.",
    icone: "M4 20h16M6 16V9M11 16V5M16 16v-4",
  },
  {
    titulo: "Implementação mais rápida do mercado",
    texto: "Campanhas, landing page, criativos, CRM e atendimento com IA no ar em até 15 dias.",
    icone: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  },
];

const numeros = [
  { valor: "+700", texto: "clientes atendidos" },
  { valor: "+R$ 100 mi", texto: "em honorários gerados" },
  { valor: "98%", texto: "de taxa de satisfação" },
  { valor: "15 dias", texto: "para a operação ir ao ar" },
];

const AUSENTES = new Set(["image2.webp"]);
const logos = [
  ...legalLogos.filter((l) => !AUSENTES.has(l.file)),
  ...extraLogos.map((l) => ({ ...l, src: `${extraLogoBasePath}/${l.file}` })),
];

const perguntas = [
  {
    pergunta: "Vocês trabalham com escritórios do meu tamanho?",
    resposta:
      "Sim. Atendemos de advogados previdenciários que estão estruturando a captação agora a escritórios com várias áreas e equipe comercial própria. O diagnóstico existe justamente para dimensionar escopo e investimento ao momento do seu escritório.",
  },
  {
    pergunta: "Já tentei agência. Por que com a Scale seria diferente?",
    resposta:
      "Porque a Scale não entrega só o anúncio. Marketing jurídico, tráfego pago, atendimento com IA, CRM e treinamento comercial ficam com um time só, que acompanha o cliente até o contrato assinado e responde pelo resultado.",
  },
  {
    pergunta: "Isso respeita o Código de Ética da OAB?",
    resposta:
      "Sim. Toda a comunicação (anúncios, landing page, criativos e mensagens automáticas) segue o caráter informativo e sóbrio exigido pelo Provimento 205/2021. Nada vai ao ar sem a validação e a aprovação do seu escritório.",
  },
  {
    pergunta: "Em quanto tempo vejo resultado?",
    resposta:
      "A implementação completa leva até 15 dias para ir ao ar. Os primeiros clientes qualificados chegam já nas primeiras semanas de anúncio ativo. O tempo até o contrato assinado varia com o tipo de benefício e o ticket do escritório.",
  },
  {
    pergunta: "Vocês atendem escritórios previdenciários?",
    resposta:
      "Sim. O previdenciário é uma das áreas com mais demanda digital que atendemos: aposentadoria, BPC/LOAS, auxílio por incapacidade, pensão por morte e revisões. Também atendemos trabalhista, família e sucessões, criminal, empresarial, tributário, imobiliário e cível.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Depende da estrutura do escritório e da meta de contratos. Por isso o primeiro passo é o diagnóstico: entendemos o cenário e desenhamos um plano de captação personalizado, com investimento em mídia e escopo dimensionados para o seu caso.",
  },
];

function Icone({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function MktJurisPrevPage() {
  return (
    <main className="mp-page" id="topo">
      {/* Pixel da Meta direto na página, logo no começo do HTML.
          POR QUÊ: o Pixel vinha só pelo GTM, numa cadeia em série (página
          inteira → GTM → fbevents.js → PageView). Medido em 19/10/2026 no
          celular: PageView aos 8,4 s em 4G e 23 s em 4G ruim, com a página
          já visível aos 3,2 s. Quem sai antes disso não vira "visualização da
          página de destino" e o connect rate do anúncio cai.
          Aqui o PageView sai assim que o HTML chega. O stub do fbq é nosso e
          tem um filtro: quando o GTM roda depois a tag dele (mesmo Pixel,
          init + PageView, e init + PageView + Lead no envio do formulário),
          o "b.fbq||" do snippet de lá reaproveita este fbq, e o filtro
          descarta o init repetido e todo PageView depois do primeiro, para
          não contar em dobro. Lead e qualquer outro evento passam. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(f,b,e,v,id){
if(f.fbq)return;var pronto=0;
var n=f.fbq=function(){var a=arguments;
if(pronto&&((a[0]==="init"&&String(a[1])===id)||(a[0]==="track"&&a[1]==="PageView")))return;
n.callMethod?n.callMethod.apply(n,a):n.queue.push(a);};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];
var t=b.createElement(e);t.async=!0;t.src=v;var s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
n("init",id);n("track","PageView");pronto=1;
})(window,document,"script","https://connect.facebook.net/en_US/fbevents.js","1271840014238682");`,
        }}
      />
      {/* A página tem de abrir na hero. Duas coisas a levavam direto ao
          formulário:
          - o navegador do Meta (Instagram/Facebook) rola sozinho até o
            formulário quando a página carrega a partir do anúncio;
          - URL que chega com âncora (/mktjuris-prev#formulario, link copiado da
            barra depois de clicar num botão).
          O script roda antes do formulário existir no HTML: tira o "#..." (a
          query, com as UTMs, fica) e, por 4 s depois de abrir, desfaz
          qualquer rolagem que não tenha vindo da pessoa. O primeiro toque,
          roda do mouse ou tecla desliga a trava, então os botões continuam
          levando ao formulário. Só na abertura da página (não no voltar). */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){
var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
if(nav&&nav.type==="back_forward")return;
if("scrollRestoration"in history)history.scrollRestoration="manual";
if(location.hash)history.replaceState(null,"",location.pathname+location.search);
scrollTo({top:0,behavior:"instant"});
var ev=["touchstart","pointerdown","wheel","keydown"],fim=Date.now()+4000;
function solta(){ev.forEach(function(e){removeEventListener(e,solta,true)});removeEventListener("scroll",volta,true);}
function volta(){if(Date.now()>fim)return solta();if(scrollY>0)scrollTo({top:0,behavior:"instant"});}
ev.forEach(function(e){addEventListener(e,solta,{capture:true,passive:true})});
addEventListener("scroll",volta,{capture:true,passive:true});
setTimeout(solta,4000);
})();`,
        }}
      />
      {/* ---- Hero (escura) ----------------------------------------------- */}
      <section className="mp-hero" aria-labelledby="mp-hero-title">
        {/* Fundo: a imagem da hero da home do institucional (a mesma do
            formulário), desfocada sob um véu quase preto. */}
        <div className="mp-hero__fundo" aria-hidden="true">
          <Image src="/images/hero-home-bg.png" alt="" fill sizes="100vw" />
        </div>
        <header className="mp-topo">
          <Image
            src="/images/scale-logo.png"
            alt="Scale Company"
            width={584}
            height={182}
            quality={90}
            sizes="7.5rem"
            priority
            className="mp-topo__logo"
          />
          <nav className="mp-topo__nav" aria-label="Seções">
            <a href="#depoimentos">Depoimentos</a>
            <a href="#para-quem">Para quem é</a>
            <a href="#o-que-fazemos">O que fazemos</a>
            <a href="#ia">Inteligência Artificial</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <div className="mp-hero__texto">
          {/* Animação acima do título: o caminho que a Scale cuida, do
              anúncio ao contrato. Um ponto de luz corre de etapa em etapa e
              acende cada uma ao chegar. Só CSS, decorativa. */}
          <ol className="mp-fluxo" aria-hidden="true">
            {fluxo.map((f, i) => (
              <li key={f.nome} style={{ "--i": i } as React.CSSProperties}>
                {i > 0 && <span className="mp-fluxo__linha" />}
                <span className="mp-fluxo__etapa">
                  <span className="mp-fluxo__no">
                    <Icone d={f.d} />
                  </span>
                  <span className="mp-fluxo__nome">{f.nome}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mp-hero__qualifica">
            Para <strong>advogados previdenciários</strong>
          </p>
          <h1 id="mp-hero-title" className="mp-hero__titulo">
            Seu marketing jurídico e comercial <em>fechando mais contratos</em>
          </h1>
          <p className="mp-hero__sub">
            Descubra como implementamos em 15 dias a operação que leva o cliente previdenciário do anúncio ao contrato assinado.
          </p>
          <ul className="mp-hero__lista">
            {promessas.map((p) => (
              <li key={p}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <a href="#formulario" className="mp-btn">
            Solicite um diagnóstico
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </div>

        {/* Carrossel de logos logo abaixo do botão: a mesma lista e a mesma
            trilha duplicada da seção de números. */}
        <div className="mp-hero__logos">
          <p className="mp-hero__logos-titulo">+700 escritórios já cresceram com a Scale</p>
          <div className="mp-num__logos">
            <ul className="mp-num__trilha">
              {[...logos, ...logos].map((l, i) => (
                <li key={i} aria-hidden={i >= logos.length || undefined}>
                  <img src={l.src} alt={i < logos.length ? l.alt : ""} decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- Situações (segunda dobra, clara) ---------------------------- */}
      <div className="mp-clara">

      <section className="mp-sec" id="para-quem" aria-labelledby="mp-sit-title">
        <h2 id="mp-sit-title" className="mp-h2">
          Reconhece seu escritório previdenciário em alguma dessas situações?
        </h2>
        <ul className="mp-sit">
          {situacoes.map((s) => (
            <li className="mp-sit__card" key={s.titulo}>
              <span className="mp-icone">
                <Icone d={s.icone} />
              </span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </li>
          ))}
        </ul>
        <Cta />
      </section>

      </div>

      {/* ---- Mecanismo ----------------------------------------------------- */}
      {/* Vídeo feito em Remotion (fonte fora do repo; só o MP4 entra aqui):
          leads dos anúncios entrando, a IA qualificando no WhatsApp e o card
          andando no CRM até o contrato. Nomes e números são ilustrativos, e
          a legenda diz isso. */}
      <section className="mp-sec mp-mec" aria-labelledby="mp-mec-title">
        <div className="mp-mec__texto">
          <p className="mp-final__kicker">Como funciona</p>
          <h2 id="mp-mec-title" className="mp-h2 mp-h2--esq">
            Do anúncio ao <span className="mp-azul">contrato assinado</span>, sem você no meio
          </h2>
          <p>
            O cliente chega pelo anúncio, a IA atende e qualifica no WhatsApp em segundos, e o CRM acompanha
            cada etapa até o contrato.
          </p>
        </div>
        {/* Dois vídeos: no celular o painel de 1080px ficaria com letra de
            6px, então lá entra a versão vertical (só a conversa ampliada e a
            esteira do CRM). Sem poster: o vídeo abre num fade do preto, e um
            poster só não serviria aos dois formatos. */}
        <figure className="mp-mec__video">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Simulação da operação: leads chegando, IA atendendo no WhatsApp e contrato fechado no CRM"
          >
            <source src="/mktjuris-prev/mecanismo-celular.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/mktjuris-prev/mecanismo.mp4" type="video/mp4" />
          </video>
          <figcaption>Simulação ilustrativa da operação.</figcaption>
        </figure>
        {/* Botão fora do bloco de texto: no desktop fica embaixo do texto, no
            celular embaixo do vídeo (grid-template-areas no CSS). */}
        <div className="mp-mec__cta">
          <Cta claro />
        </div>
      </section>

      {/* ---- Depoimentos -------------------------------------------------- */}
      <section className="mp-sec" id="depoimentos" aria-labelledby="mp-dep-title">
        <h2 id="mp-dep-title" className="mp-h2">
          Escritórios de todos os tamanhos crescem ainda mais com a Scale
        </h2>
        <p className="mp-sub">Torne-se o próximo case de sucesso da Scale no previdenciário.</p>
        <DepoimentosCarrossel />
        <Cta />
      </section>

      {/* ---- Pessoas ------------------------------------------------------ */}
      <section className="mp-sec" aria-labelledby="mp-pes-title">
        <h2 id="mp-pes-title" className="mp-h2">
          Advogados de todo o Brasil confiam na Scale
        </h2>
        <p className="mp-sub">Junte-se a eles para se tornar o próximo case de sucesso.</p>
        <PessoasCirculos />
      </section>

      {/* ---- Tem tudo ----------------------------------------------------- */}
      <section className="mp-sec mp-tudo" id="o-que-fazemos" aria-labelledby="mp-tudo-title">
        <div className="mp-tudo__texto">
          <h2 id="mp-tudo-title" className="mp-h2 mp-h2--esq mp-h2--grande">
            A Scale tem tudo o que seu escritório previdenciário precisa para <span className="mp-azul">fechar mais contratos</span>
          </h2>
          <Cta claro />
        </div>
        <div className="mp-tudo__janela">
          {/* Lista duplicada: a animação sobe exatamente metade da trilha e
              a segunda metade é cópia da primeira, então o loop emenda. */}
          <ul className="mp-tudo__trilha">
            {[...servicos, ...servicos].map((s, i) => (
              <li className="mp-tudo__card" key={i} aria-hidden={i >= servicos.length || undefined}>
                <span className="mp-icone mp-icone--mini">
                  <Icone d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                </span>
                <span>
                  <strong>{s.titulo}</strong>
                  <span>{s.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- IA ----------------------------------------------------------- */}
      <section className="mp-sec mp-ia" id="ia" aria-labelledby="mp-ia-title">
        <div className="mp-ia__texto">
          <h2 id="mp-ia-title" className="mp-h2 mp-h2--esq">
            Seu escritório previdenciário na linha de frente da <span className="mp-azul">Inteligência Artificial</span>
          </h2>
          <p>
            Implementamos o melhor da IA no seu marketing e no seu comercial para que o seu
            escritório atenda o cliente mais rápido e feche mais contratos.
          </p>
          <Cta claro />
        </div>
        <div className="mp-orbita" aria-hidden="true">
          <span className="mp-orbita__anel mp-orbita__anel--1" />
          <span className="mp-orbita__anel mp-orbita__anel--2" />
          <span className="mp-orbita__centro">
            <img src="/mktjuris-4/scale-icone.png" alt="" width={171} height={171} loading="lazy" decoding="async" />
          </span>
          <ul className="mp-orbita__giro">
            {orbita.map((o, i) => (
              <li key={o.nome} style={{ "--i": i, "--n": orbita.length } as React.CSSProperties} title={o.nome}>
                <span className="mp-orbita__no">
                  <Icone d={o.d} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Plataformas -------------------------------------------------- */}
      <section className="mp-sec" aria-labelledby="mp-plat-title">
        <h2 id="mp-plat-title" className="mp-h2">
          Operamos nas maiores plataformas de tráfego do mundo
        </h2>
        <p className="mp-sub">Time com certificação Google Ads Search, anunciando onde quem busca aposentadoria ou benefício do INSS procura um advogado.</p>
        <ul className="mp-plat">
          <li>
            <span className="mp-plat__icone">
              <GoogleAdsLogo />
            </span>
            <span>
              <strong>Google Ads</strong>
              <small>Search Certified</small>
            </span>
          </li>
          <li>
            <span className="mp-plat__icone">
              <MetaLogo />
            </span>
            <span>
              <strong>Meta Ads</strong>
              <small>Facebook e Instagram</small>
            </span>
          </li>
          <li>
            <span className="mp-plat__icone">
              <WhatsAppLogo />
            </span>
            <span>
              <strong>WhatsApp</strong>
              <small>Atendimento com IA</small>
            </span>
          </li>
        </ul>
      </section>

      {/* ---- Números ------------------------------------------------------ */}
      <section className="mp-sec" aria-labelledby="mp-num-title">
        <h2 id="mp-num-title" className="mp-h2">
          <span className="mp-azul">Especialista em captação</span> para advogados previdenciários e escritórios de todo o Brasil.
        </h2>
        <ul className="mp-dest">
          {destaques.map((d) => (
            <li key={d.titulo}>
              <span className="mp-icone">
                <Icone d={d.icone} />
              </span>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </li>
          ))}
        </ul>
        <div className="mp-num">
          <dl className="mp-num__lista">
            {numeros.map((n) => (
              <div key={n.texto}>
                <dt>{n.valor}</dt>
                <dd>{n.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="mp-num__logos">
            <ul className="mp-num__trilha">
              {[...logos, ...logos].map((l, i) => (
                <li key={i} aria-hidden={i >= logos.length || undefined}>
                  <img src={l.src} alt={i < logos.length ? l.alt : ""} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Cta />
      </section>

      {/* ---- FAQ ---------------------------------------------------------- */}
      <section className="mp-sec mp-faq" id="faq" aria-labelledby="mp-faq-title">
        <h2 id="mp-faq-title" className="mp-h2">
          Tire suas dúvidas antes de começar
        </h2>
        <ul className="mp-faq__lista">
          {perguntas.map((p) => (
            <li key={p.pergunta}>
              <details className="mp-faq__item">
                <summary>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                  {p.pergunta}
                </summary>
                <p>{p.resposta}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- Fechamento ---------------------------------------------------- */}
      <section className="mp-final" aria-labelledby="mp-final-title">
        <div className="mp-final__fundo" aria-hidden="true">
          <Image src="/images/hero-home-bg.png" alt="" fill sizes="100vw" />
        </div>
        <p className="mp-final__kicker">Diagnóstico</p>
        <h2 id="mp-final-title" className="mp-h2 mp-h2--grande">
          Advogados previdenciários que crescem de verdade pensam como empresários.
        </h2>
        <p className="mp-final__texto">
          Pare de depender apenas de indicações instáveis ou de ações isoladas de marketing. Implemente um
          ecossistema integrado de atração, qualificação e vendas, e assuma o controle definitivo sobre o
          crescimento do seu escritório previdenciário.
        </p>
        <Cta />
      </section>

      {/* ---- Rodapé ------------------------------------------------------- */}
      <footer className="mp-rodape">
        <div className="mp-rodape__linha">
          <Image src="/mktjuris-4/scale-icone.png" alt="Scale Company" width={171} height={171} sizes="2.5rem" className="mp-rodape__logo" />
          <a href="#topo" className="mp-rodape__topo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 15 6-6 6 6" />
            </svg>
            Retornar ao topo
          </a>
        </div>
        <p className="mp-rodape__legal">
          {new Date().getFullYear()} © Scale Company. Todos os direitos reservados.{" "}
          <a href="/politica-de-privacidade">Política de privacidade</a>
        </p>
      </footer>
      {/* Formulário em tela cheia: abre no clique de qualquer botão para
          #formulario; fechado, não renderiza nada. */}
      <FormularioTypeform />
    </main>
  );
}
