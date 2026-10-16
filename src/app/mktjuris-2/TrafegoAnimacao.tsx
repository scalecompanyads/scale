// Animação do slide "Tráfego pago": o laço das campanhas inteligentes.
// Feita aqui, em SVG + CSS (sem vídeo), no tom editorial do resto da página:
// fundo preto, fios finos, rótulos em caixa alta, azuis da marca e o logo.
//
// Um ciclo de 5,5s, em loop (o mesmo dos pulsos em SMIL, `dur`):
//   0–25%   o anúncio na Meta gera um lead; o pulso vai até a Scale;
//   25–50%  o lead anda no CRM: novo lead → consulta marcada → contrato;
//   50–72%  a conversão (o contrato) volta para a Meta pelo arco de baixo;
//   72–95%  a Meta passa a otimizar para contratos e o custo cai.
// As etapas em CSS usam as mesmas porcentagens (mktjuris-2.css, .m2-ta).
// Os números são ilustrativos, como nas telas da ferramenta.
export function TrafegoAnimacao() {
  return (
    <svg className="m2-ta" viewBox="0 0 880 780" role="img" aria-label="A conversão de cada contrato assinado volta para a Meta, que passa a otimizar os anúncios para contratos">
      <rect width="880" height="780" fill="#05060a" />
      <g className="m2-ta__grade" aria-hidden="true">
        {[110, 220, 330, 440, 550, 660, 770].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="780" />
        ))}
        {[110, 220, 330, 440, 550, 660].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="880" y2={y} />
        ))}
      </g>

      <text className="m2-ta__rotulo" x="48" y="68">
        [ CAMPANHAS INTELIGENTES ]
      </text>
      <text className="m2-ta__rotulo" x="832" y="68" textAnchor="end">
        CONVERSÕES DE VOLTA PARA A META
      </text>

      {/* Nó da Meta */}
      <g>
        <rect className="m2-ta__no" x="48" y="120" width="300" height="270" rx="8" />
        <text className="m2-ta__rotulo" x="72" y="152">
          META ADS
        </text>
        <rect x="72" y="172" width="252" height="118" rx="6" fill="url(#m2-ta-anuncio)" />
        <text className="m2-ta__anuncio" x="88" y="212">
          Teve juros abusivos
        </text>
        <text className="m2-ta__anuncio" x="88" y="238">
          no seu financiamento?
        </text>
        <rect x="88" y="256" width="92" height="22" rx="4" fill="#f7f8fc" />
        <text className="m2-ta__botao" x="134" y="271" textAnchor="middle">
          Falar agora
        </text>
        <text className="m2-ta__pequeno" x="72" y="326">
          OTIMIZANDO PARA
        </text>
        <text className="m2-ta__estado m2-ta__estado--antes" x="72" y="360">
          Cliques
        </text>
        <text className="m2-ta__estado m2-ta__estado--depois" x="72" y="360">
          Contratos
        </text>
        <rect className="m2-ta__recebido" x="196" y="340" width="128" height="28" rx="4" />
        <text className="m2-ta__recebido-texto" x="260" y="359" textAnchor="middle">
          + conversão
        </text>
      </g>

      {/* Nó da Scale */}
      <g>
        <rect className="m2-ta__no" x="532" y="120" width="300" height="270" rx="8" />
        <image href="/images/scale-logo.png" x="556" y="140" width="104" height="33" />
        <text className="m2-ta__rotulo" x="808" y="160" textAnchor="end">
          CRM
        </text>
        {[
          { y: 196, texto: "Novo lead · Bancário", classe: "m2-ta__etapa--1" },
          { y: 252, texto: "Consulta marcada", classe: "m2-ta__etapa--2" },
          { y: 308, texto: "Contrato assinado", classe: "m2-ta__etapa--3" },
        ].map((e) => (
          <g key={e.texto} className={`m2-ta__etapa ${e.classe}`}>
            <rect x="556" y={e.y} width="252" height="44" rx="6" />
            <circle cx="578" cy={e.y + 22} r="5" />
            <text x="594" y={e.y + 27}>
              {e.texto}
            </text>
          </g>
        ))}
      </g>

      {/* Arcos: lead vai por cima, conversão volta por baixo. */}
      <path id="m2-ta-ida" className="m2-ta__arco" d="M348,200 C420,130 460,130 532,200" />
      <path id="m2-ta-volta" className="m2-ta__arco m2-ta__arco--volta" d="M532,320 C460,400 420,400 348,320" />
      <text className="m2-ta__pequeno" x="440" y="142" textAnchor="middle">
        LEAD
      </text>
      <text className="m2-ta__pequeno m2-ta__pequeno--azul" x="440" y="414" textAnchor="middle">
        CONVERSÃO
      </text>

      <g className="m2-ta__pulsos" aria-hidden="true">
        <circle r="7" fill="#8ccfff">
          <animateMotion dur="5.5s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.04;0.24;1" calcMode="linear">
            <mpath href="#m2-ta-ida" />
          </animateMotion>
          <animate attributeName="opacity" dur="5.5s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.04;0.24;0.26;1" />
        </circle>
        <circle r="7" fill="#3f7bff">
          <animateMotion dur="5.5s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.5;0.7;1" calcMode="linear">
            <mpath href="#m2-ta-volta" />
          </animateMotion>
          <animate attributeName="opacity" dur="5.5s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.49;0.5;0.7;0.72;1" />
        </circle>
      </g>

      {/* Painel de baixo: o custo por contrato caindo. */}
      <g>
        <rect className="m2-ta__no" x="48" y="450" width="784" height="282" rx="8" />
        <text className="m2-ta__rotulo" x="72" y="484">
          CUSTO POR CONTRATO
        </text>
        <text className="m2-ta__numero m2-ta__numero--antes" x="72" y="548">
          R$ 309
        </text>
        <text className="m2-ta__numero m2-ta__numero--depois" x="72" y="548">
          R$ 222
        </text>
        <text className="m2-ta__frase" x="72" y="676">
          A Meta aprende com quem fechou contrato,
        </text>
        <text className="m2-ta__frase" x="72" y="704">
          não com quem só clicou.
        </text>
        <g className="m2-ta__eixo">
          <line x1="420" y1="690" x2="800" y2="690" />
        </g>
        <polyline className="m2-ta__linha m2-ta__linha--base" points="420,520 480,540 540,530 600,560 660,600 720,630 800,660" />
        <polyline className="m2-ta__linha" points="420,520 480,540 540,530 600,560 660,600 720,630 800,660" />
        <text className="m2-ta__pequeno" x="800" y="716" textAnchor="end">
          ÚLTIMOS 90 DIAS
        </text>
      </g>

      <defs>
        <linearGradient id="m2-ta-anuncio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2340ff" />
          <stop offset="1" stopColor="#0b1a4a" />
        </linearGradient>
      </defs>
    </svg>
  );
}
