import "./mktjuris-motor.css";

// Dobra 3: três cards, cada um com uma "simulação" animada do que o texto
// descreve (painel de tráfego, teste de criativos, triagem no WhatsApp) e o
// título + bullets logo abaixo. As animações são só CSS, em loop, sem JS.

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function SimTrafego() {
  return (
    <div className="mj-sim mj-sim--ads" aria-hidden="true">
      <div className="mj-sim__bar">
        <span className="mj-sim__live">
          <i />
          Otimizando 24/7
        </span>
        <span className="mj-sim__pill">Google Ads · Meta Ads</span>
      </div>

      <svg className="mj-ads__chart" viewBox="0 0 260 96" preserveAspectRatio="none">
        <defs>
          <linearGradient id="mj-ads-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#588dff" stopOpacity="0.38" />
            <stop offset="1" stopColor="#588dff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="mj-ads__grid">
          <line x1="0" y1="24" x2="260" y2="24" />
          <line x1="0" y1="52" x2="260" y2="52" />
          <line x1="0" y1="80" x2="260" y2="80" />
        </g>
        <path
          className="mj-ads__area"
          d="M0,82 C28,80 40,64 70,66 S108,44 138,46 S178,22 208,20 S244,10 260,8 L260,96 L0,96 Z"
          fill="url(#mj-ads-fill)"
        />
        <path
          className="mj-ads__line"
          d="M0,82 C28,80 40,64 70,66 S108,44 138,46 S178,22 208,20 S244,10 260,8"
          fill="none"
        />
        <circle className="mj-ads__dot" cx="260" cy="8" r="4" />
      </svg>

      <div className="mj-sim__stats">
        <div className="mj-stat">
          <span>Custo por lead</span>
          <strong className="mj-stat__down">
            R$ 38 <i>↓ 42%</i>
          </strong>
        </div>
        <div className="mj-stat">
          <span>Leads qualificados</span>
          <strong className="mj-stat__up">
            127 <i>↑ hoje</i>
          </strong>
        </div>
      </div>
    </div>
  );
}

const criativos = [
  { letra: "A", valor: "1,2x" },
  { letra: "B", valor: "3,4x" },
  { letra: "C", valor: "1,8x" },
];

function SimCriativos() {
  return (
    <div className="mj-sim mj-sim--test" aria-hidden="true">
      <div className="mj-sim__bar">
        <span className="mj-sim__pill">Teste de criativos</span>
        <span className="mj-sim__live">
          <i />
          Rodando
        </span>
      </div>

      <ul className="mj-test">
        {criativos.map((c) => (
          <li className={`mj-test__row mj-test__row--${c.letra.toLowerCase()}`} key={c.letra}>
            <span className="mj-test__thumb">{c.letra}</span>
            <span className="mj-test__bar">
              <i />
            </span>
            <span className="mj-test__val">{c.valor}</span>
          </li>
        ))}
      </ul>

      <div className="mj-test__winner">
        <span className="mj-test__winner-tag">Vencedor</span>
        Criativo B: 3,4x mais contratos por real investido
      </div>
    </div>
  );
}

function SimFiltro() {
  return (
    <div className="mj-sim mj-sim--chat" aria-hidden="true">
      <div className="mj-chat__head">
        <span className="mj-chat__avatar">JR</span>
        <div className="mj-chat__who">
          <strong>Novo contato</strong>
          <span>online · 02:14</span>
        </div>
        <span className="mj-sim__pill mj-sim__pill--green">Filtro ativo</span>
      </div>

      <div className="mj-chat__body">
        <p className="mj-chat__msg mj-chat__msg--in mj-chat__msg--1">
          Boa noite, fui demitido e não recebi nada. Preciso de um advogado.
        </p>
        <p className="mj-chat__msg mj-chat__msg--out mj-chat__msg--2">
          Entendi. Você tinha carteira assinada? Há quanto tempo estava na empresa?
        </p>
        <p className="mj-chat__msg mj-chat__msg--in mj-chat__msg--3">Sim, 4 anos de registro.</p>
        <p className="mj-chat__status mj-chat__msg--4">
          {CHECK}
          Lead qualificado. Enviado para o seu WhatsApp.
        </p>
      </div>
    </div>
  );
}

const motores = [
  {
    titulo: "Tráfego de Precisão Cirúrgica",
    Sim: SimTrafego,
    bullets: [
      "Monitoramento implacável 24/7 para que o seu orçamento não seja desperdiçado com cliques inúteis.",
      "Algoritmos que “caçam” os clientes com maior urgência e potencial financeiro na sua região.",
      "Otimização brutal focada em ROI: máximo de leads qualificados pelo menor custo possível.",
    ],
  },
  {
    titulo: "Anúncios Que Convertem Curiosos",
    Sim: SimCriativos,
    bullets: [
      "Criação acelerada para colocar sua máquina para rodar (e dar lucro) em tempo recorde.",
      "Testes simultâneos para descobrir exatamente qual argumento atrai os honorários mais altos.",
      "Imagens e textos persuasivos desenhados para dominar a atenção e gerar desejo imediato pelo seu serviço.",
    ],
  },
  {
    titulo: "Filtro Automático de Curiosos (24h)",
    Sim: SimFiltro,
    bullets: [
      "Atendimento imediato nos primeiros segundos, seja de madrugada ou nos finais de semana.",
      "Triagem implacável: bloqueamos quem não tem dinheiro e separamos quem tem real potencial.",
      "O prêmio final: apenas clientes “quentes” e prontos para assinar chegam ao seu WhatsApp.",
    ],
  },
];

export function MotorSection() {
  return (
    <section className="mj-motor" aria-labelledby="mj-motor-title">
      <div className="mj-motor__head">
        <h2 id="mj-motor-title" className="mj-motor__title">
          O Motor da Sua Máquina: Como Garantimos Reuniões Diárias.
        </h2>
        <p className="mj-motor__sub">
          Esqueça o &ldquo;achismo&rdquo; das agências tradicionais. Unimos nossa metodologia de
          captação jurídica com automações inteligentes que fazem o trabalho sujo 24h por dia.
          Menos custo para o seu bolso, mais contratos na sua mesa.
        </p>
      </div>

      <div className="mj-motor__grid">
        {motores.map(({ titulo, Sim, bullets }) => (
          <article className="mj-panel mj-motor__card" key={titulo}>
            <Sim />
            <div className="mj-motor__body">
              <h3 className="mj-motor__card-title">{titulo}</h3>
              <ul className="mj-motor__list">
                {bullets.map((texto) => (
                  <li key={texto}>
                    <span className="mj-motor__check">{CHECK}</span>
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mj-motor__cta">
        <a href="#formulario" className="mj-btn">
          Quero captar mais clientes
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
