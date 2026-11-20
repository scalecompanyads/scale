/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { legalLogos } from "@/data/legalLogos";
import { extraLogos, extraLogoBasePath } from "@/data/legalExtraLogos";
import { DepoimentosCarrossel, PessoasCirculos } from "./Casos";
import { FormularioTypeform } from "./FormularioTypeform";
import { GoogleAdsLogo, MetaLogo, WhatsAppLogo } from "./Plataformas";
import "./parceria-alida-tiziane.css";

// /parceria-alida-tiziane: LP da parceria com a Alida Tiziane, que indica
// advogados para a Scale. Modelada na /mktjuris-4 (mesma estrutura, cases,
// números e FAQ); muda a primeira dobra, com a foto do Gabriel e a dela lado
// a lado (recortados, num palco azul), e o formulário, que ganha uma
// pergunta de voucher. Todo número e
// todo case aqui já é afirmado em outra página da Scale.
//
// A página não diz nada sobre a Alida além de que ela é parceira e indica a
// Scale, nem promete o que o voucher dá: as duas coisas são da parceria, não
// desta página. Quando houver a condição combinada, ela entra aqui.
//
// Todo botão aponta para #formulario e abre o formulário em tela cheia
// (FormularioTypeform). Não há formulário na página: o navegador do Meta
// rolava até ele sozinho quando a página abria pelo anúncio.

function Cta({ claro }: { claro?: boolean }) {
  return (
    <div className={`pa-cta${claro ? " pa-cta--claro" : ""}`}>
      <a href="#formulario" className="pa-btn">
        Fale com um especialista
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </a>
      <p className="pa-cta__nota">*Cadastro gratuito em apenas 30s.</p>
    </div>
  );
}

// Números da hero: os mesmos da faixa de números mais abaixo.
const provas = [
  { valor: "+700", texto: "escritórios atendidos" },
  { valor: "+R$ 100 mi", texto: "em honorários gerados" },
  { valor: "15 dias", texto: "para ir ao ar" },
];

const situacoes = [
  {
    titulo: "Seu escritório depende 100% de indicação para crescer?",
    texto: "Mês bom e mês ruim dependem de quem lembrou de você. Sem um canal próprio, não há como planejar contratação nem meta.",
    icone: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6",
  },
  {
    titulo: "Já trocou de agência mais de uma vez?",
    texto: "Cada troca recomeça do zero, e nenhuma delas entendia de advocacia nem respondia pelo contrato assinado.",
    icone: "M4 7h13l-3-3M20 17H7l3 3",
  },
  {
    titulo: "Você investe em anúncio no escuro?",
    texto: "O dinheiro sai todo mês, mas ninguém mostra quantos contatos viraram reunião e quantas reuniões viraram contrato.",
    icone: "M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7ZM4 4l16 16",
  },
  {
    titulo: "Os contatos chegam, mas não viram contrato?",
    texto: "Resposta demorada, triagem manual e nenhum processo comercial: o lead esfria antes de alguém falar com ele.",
    icone: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM9 12h.01M12 12h.01M15 12h.01",
  },
  {
    titulo: "Seu tempo vai para a operação, não para a advocacia?",
    texto: "Postar, responder, cobrar retorno e controlar planilha: o sócio vira gerente de marketing sem ter pedido o cargo.",
    icone: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
];

const servicos = [
  { titulo: "Estratégia e posicionamento", texto: "Diagnóstico do escritório, das áreas de atuação e do cliente ideal antes de qualquer anúncio ir ao ar." },
  { titulo: "Tráfego pago no Google e no Instagram", texto: "Campanhas para quem já procura um advogado na sua área, com orçamento acompanhado semana a semana." },
  { titulo: "Landing pages e criativos", texto: "Páginas feitas para converter e artes e vídeos no tom sóbrio que o Provimento 205/2021 da OAB exige." },
  { titulo: "Atendimento e triagem com IA 24h", texto: "Cada contato respondido em segundos, a qualquer hora. Só quem tem perfil chega ao WhatsApp do escritório." },
  { titulo: "CRM do primeiro contato ao contrato", texto: "Cada lead acompanhado em um painel: de onde veio, em que etapa está e quanto virou em honorários." },
  { titulo: "Treinamento comercial", texto: "Roteiro, abordagem e acompanhamento para a sua equipe transformar reunião em contrato assinado." },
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

const destaques = [
  {
    titulo: "Marketing e comercial integrados",
    texto: "Do anúncio ao contrato de honorários assinado, com um time só respondendo pelo resultado.",
    icone: "M4 12h6l2-5 3 10 2-5h3",
  },
  {
    titulo: "+700 clientes e +R$ 100 mi em honorários",
    texto: "Escritórios de todo o Brasil e das principais áreas do direito já rodam a operação com a Scale.",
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
      "Sim. Atendemos de advogados que estão estruturando a captação agora a escritórios com várias áreas e equipe comercial própria. O diagnóstico existe justamente para dimensionar escopo e investimento ao momento do seu escritório.",
  },
  {
    pergunta: "Já tentei agência. Por que com a Scale seria diferente?",
    resposta:
      "Porque a Scale não entrega só o anúncio. Marketing jurídico, tráfego pago, atendimento com IA, CRM e treinamento comercial ficam com um time só, que acompanha o lead até o contrato assinado e responde pelo resultado.",
  },
  {
    pergunta: "Isso respeita o Código de Ética da OAB?",
    resposta:
      "Sim. Toda a comunicação (anúncios, landing page, criativos e mensagens automáticas) segue o caráter informativo e sóbrio exigido pelo Provimento 205/2021. Nada vai ao ar sem a validação e a aprovação do seu escritório.",
  },
  {
    pergunta: "Em quanto tempo vejo resultado?",
    resposta:
      "A implementação completa leva até 15 dias para ir ao ar. Os primeiros leads qualificados chegam já nas primeiras semanas de anúncio ativo. O tempo até o contrato assinado varia com a área e o ticket do escritório.",
  },
  {
    pergunta: "Vocês atendem qualquer área do direito?",
    resposta:
      "Atendemos as principais áreas com demanda digital: previdenciário, trabalhista, família e sucessões, criminal, empresarial, tributário, imobiliário e cível.",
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

export default function ParceriaAlidaTizianePage() {
  return (
    <main className="pa-page" id="topo">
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
          - URL que chega com âncora (/parceria-alida-tiziane#formulario, link copiado da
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
      {/* ---- Hero (clara) ------------------------------------------------ */}
      <section className="pa-hero" aria-labelledby="pa-hero-title">
        <header className="pa-topo">
          <Image
            src="/images/scale-logo-about.png"
            alt="Scale Company"
            width={584}
            height={182}
            quality={90}
            sizes="7.5rem"
            priority
            className="pa-topo__logo"
          />
          <nav className="pa-topo__nav" aria-label="Seções">
            <a href="#depoimentos">Depoimentos</a>
            <a href="#para-quem">Para quem é</a>
            <a href="#o-que-fazemos">O que fazemos</a>
            <a href="#ia">Inteligência Artificial</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#formulario" className="pa-btn pa-btn--mini">
            Fale com um especialista
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </header>

        <div className="pa-hero__grade">
          <div className="pa-hero__texto">
            <p className="pa-convite">
              <span className="pa-convite__ponto" aria-hidden="true" />
              Convite de <strong>Alida Tiziane</strong>
            </p>
            <h1 id="pa-hero-title" className="pa-hero__titulo">
              A Alida indicou. Agora seu escritório vai <em>fechar mais contratos.</em>
            </h1>
            <p className="pa-hero__sub">
              Marketing jurídico, tráfego pago, atendimento com IA e processo comercial com um
              time só, do primeiro anúncio ao contrato assinado.
            </p>
            <dl className="pa-prova">
              {provas.map((n) => (
                <div key={n.texto}>
                  <dt>{n.valor}</dt>
                  <dd>{n.texto}</dd>
                </div>
              ))}
            </dl>
            <div className="pa-voucher">
              <span className="pa-voucher__icone" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z" />
                  <path d="M10 6v12" strokeDasharray="2 2" />
                </svg>
              </span>
              <p>
                <strong>Tem um voucher da Alida?</strong>
                <span>Ele é pedido no cadastro e identifica que você veio pela parceria.</span>
              </p>
            </div>
            <a href="#formulario" className="pa-btn pa-hero__btn">
              Usar meu convite
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>

          {/* Palco da parceria: os dois recortados sobre o mesmo azul, de pé
              na base, a Alida um pouco à frente. Nome de cada um num selo
              branco embaixo. */}
          <figure className="pa-palco" aria-label="Gabriel Dias, co-fundador da Scale Company, e Alida Tiziane, parceira">
            <span className="pa-palco__marca" aria-hidden="true">
              Scale <b>×</b> Alida
            </span>
            <Image
              src="/mktjuris-4/gabriel-dias-2.png"
              alt="Gabriel Dias, co-fundador da Scale Company"
              width={481}
              height={750}
              quality={90}
              sizes="(min-width: 900px) 17rem, 48vw"
              priority
              className="pa-palco__pessoa pa-palco__pessoa--scale"
            />
            <Image
              src="/parceria-alida-tiziane/alida-tiziane-recorte.webp"
              alt="Alida Tiziane, parceira da Scale Company"
              width={779}
              height={1300}
              quality={90}
              sizes="(min-width: 900px) 17rem, 48vw"
              priority
              className="pa-palco__pessoa pa-palco__pessoa--parceira"
            />
            <figcaption className="pa-palco__nomes">
              <span>
                <strong>Gabriel Dias</strong>
                Co-fundador da Scale
              </span>
              <span>
                <strong>Alida Tiziane</strong>
                Parceira da Scale
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---- Situações ---------------------------------------------------- */}
      <section className="pa-sec" id="para-quem" aria-labelledby="pa-sit-title">
        <h2 id="pa-sit-title" className="pa-h2">
          Reconhece seu escritório em alguma dessas situações?
        </h2>
        <ul className="pa-sit">
          {situacoes.map((s) => (
            <li className="pa-sit__card" key={s.titulo}>
              <span className="pa-icone">
                <Icone d={s.icone} />
              </span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </li>
          ))}
        </ul>
        <Cta />
      </section>

      {/* ---- Depoimentos -------------------------------------------------- */}
      <section className="pa-sec" id="depoimentos" aria-labelledby="pa-dep-title">
        <h2 id="pa-dep-title" className="pa-h2">
          Escritórios de todos os tamanhos crescem ainda mais com a Scale
        </h2>
        <p className="pa-sub">Torne-se o próximo case de sucesso da Scale.</p>
        <DepoimentosCarrossel />
        <Cta />
      </section>

      {/* ---- Pessoas ------------------------------------------------------ */}
      <section className="pa-sec" aria-labelledby="pa-pes-title">
        <h2 id="pa-pes-title" className="pa-h2">
          Advogados de todo o Brasil confiam na Scale
        </h2>
        <p className="pa-sub">Junte-se a eles para se tornar o próximo case de sucesso.</p>
        <PessoasCirculos />
      </section>

      {/* ---- Tem tudo ----------------------------------------------------- */}
      <section className="pa-sec pa-tudo" id="o-que-fazemos" aria-labelledby="pa-tudo-title">
        <div className="pa-tudo__texto">
          <h2 id="pa-tudo-title" className="pa-h2 pa-h2--esq pa-h2--grande">
            A Scale tem tudo o que seu escritório precisa para <span className="pa-azul">fechar mais contratos</span>
          </h2>
          <Cta claro />
        </div>
        <div className="pa-tudo__janela">
          {/* Lista duplicada: a animação sobe exatamente metade da trilha e
              a segunda metade é cópia da primeira, então o loop emenda. */}
          <ul className="pa-tudo__trilha">
            {[...servicos, ...servicos].map((s, i) => (
              <li className="pa-tudo__card" key={i} aria-hidden={i >= servicos.length || undefined}>
                <span className="pa-icone pa-icone--mini">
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
      <section className="pa-sec pa-ia" id="ia" aria-labelledby="pa-ia-title">
        <div className="pa-ia__texto">
          <h2 id="pa-ia-title" className="pa-h2 pa-h2--esq">
            Seu escritório na linha de frente da <span className="pa-azul">Inteligência Artificial</span>
          </h2>
          <p>
            Implementamos o melhor da IA no seu marketing e no seu comercial para que o seu
            escritório atenda mais rápido e venda mais.
          </p>
          <Cta claro />
        </div>
        <div className="pa-orbita" aria-hidden="true">
          <span className="pa-orbita__anel pa-orbita__anel--1" />
          <span className="pa-orbita__anel pa-orbita__anel--2" />
          <span className="pa-orbita__centro">
            <img src="/mktjuris-4/scale-icone.png" alt="" width={171} height={171} loading="lazy" decoding="async" />
          </span>
          <ul className="pa-orbita__giro">
            {orbita.map((o, i) => (
              <li key={o.nome} style={{ "--i": i, "--n": orbita.length } as React.CSSProperties} title={o.nome}>
                <span className="pa-orbita__no">
                  <Icone d={o.d} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Plataformas -------------------------------------------------- */}
      <section className="pa-sec" aria-labelledby="pa-plat-title">
        <h2 id="pa-plat-title" className="pa-h2">
          Operamos nas maiores plataformas de tráfego do mundo
        </h2>
        <p className="pa-sub">Time com certificação Google Ads Search, anunciando onde o seu cliente procura um advogado.</p>
        <ul className="pa-plat">
          <li>
            <span className="pa-plat__icone">
              <GoogleAdsLogo />
            </span>
            <span>
              <strong>Google Ads</strong>
              <small>Search Certified</small>
            </span>
          </li>
          <li>
            <span className="pa-plat__icone">
              <MetaLogo />
            </span>
            <span>
              <strong>Meta Ads</strong>
              <small>Facebook e Instagram</small>
            </span>
          </li>
          <li>
            <span className="pa-plat__icone">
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
      <section className="pa-sec" aria-labelledby="pa-num-title">
        <h2 id="pa-num-title" className="pa-h2">
          <span className="pa-azul">Especialista em captação</span> para escritórios de advocacia de todo o Brasil.
        </h2>
        <ul className="pa-dest">
          {destaques.map((d) => (
            <li key={d.titulo}>
              <span className="pa-icone">
                <Icone d={d.icone} />
              </span>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </li>
          ))}
        </ul>
        <div className="pa-num">
          <dl className="pa-num__lista">
            {numeros.map((n) => (
              <div key={n.texto}>
                <dt>{n.valor}</dt>
                <dd>{n.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="pa-num__logos">
            <ul className="pa-num__trilha">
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
      <section className="pa-sec pa-faq" id="faq" aria-labelledby="pa-faq-title">
        <h2 id="pa-faq-title" className="pa-h2">
          Tire suas dúvidas antes de começar
        </h2>
        <ul className="pa-faq__lista">
          {perguntas.map((p) => (
            <li key={p.pergunta}>
              <details className="pa-faq__item">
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

      {/* ---- Rodapé ------------------------------------------------------- */}
      <footer className="pa-rodape">
        <div className="pa-rodape__linha">
          <Image src="/mktjuris-4/scale-icone.png" alt="Scale Company" width={171} height={171} sizes="2.5rem" className="pa-rodape__logo" />
          <a href="#topo" className="pa-rodape__topo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 15 6-6 6 6" />
            </svg>
            Retornar ao topo
          </a>
        </div>
        <p className="pa-rodape__legal">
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
