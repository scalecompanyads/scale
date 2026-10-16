// Animação do slide do treinamento comercial: o roteiro da consulta.
// Feita aqui, em SVG + CSS, no mesmo tom das outras. Ciclo de 6s, em loop:
//   8–62%   os quatro passos do roteiro vão sendo cumpridos;
//   30–55%  a pergunta "quanto custa?" e a resposta de quem foi treinado;
//   62–90%  as barras de antes e depois do treinamento crescem.
// Sem números: as barras mostram a diferença, não prometem uma taxa.
const passos = ["Entender o caso", "Mostrar o caminho", "Responder o “quanto custa?”", "Fechar o contrato"];

export function ComercialAnimacao() {
  return (
    <svg className="m2-ta m2-com" viewBox="0 0 880 780" role="img" aria-label="O roteiro da consulta ensinado no treinamento comercial, da conversa ao contrato fechado">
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
        [ TREINAMENTO COMERCIAL ]
      </text>
      <image href="/images/scale-logo.png" x="728" y="44" width="104" height="33" />

      {/* Roteiro */}
      <rect className="m2-ta__no" x="48" y="110" width="360" height="400" rx="8" />
      <text className="m2-ta__rotulo" x="72" y="146">
        ROTEIRO DA CONSULTA
      </text>
      {passos.map((p, i) => (
        <g key={p} className={`m2-com__passo m2-com__passo--${i + 1}`}>
          <text className="m2-com__num" x="72" y={210 + i * 78}>
            {String(i + 1).padStart(2, "0")}
          </text>
          <text x="116" y={210 + i * 78}>
            {p}
          </text>
          <line className="m2-com__risco" x1="116" y1={228 + i * 78} x2="384" y2={228 + i * 78} />
        </g>
      ))}

      {/* Pergunta e resposta */}
      <rect className="m2-ta__no" x="432" y="110" width="400" height="400" rx="8" />
      <text className="m2-ta__rotulo" x="456" y="146">
        NA CONSULTA
      </text>
      <g className="m2-com__fala m2-com__fala--cliente">
        <rect x="456" y="176" width="200" height="50" rx="8" />
        <text x="476" y="207">
          Quanto custa?
        </text>
      </g>
      <g className="m2-com__fala m2-com__fala--resposta">
        <rect x="476" y="250" width="332" height="122" rx="8" />
        <text className="m2-ia__autor" x="492" y="242">
          ✦ RESPOSTA TREINADA
        </text>
        <text x="492" y="284">
          Antes do valor, deixa eu te
        </text>
        <text x="492" y="308">
          mostrar o que dá para recuperar
        </text>
        <text x="492" y="332">
          no seu caso e como vamos fazer.
        </text>
      </g>
      <g className="m2-com__fechou">
        <rect x="456" y="404" width="352" height="74" rx="8" />
        <circle cx="490" cy="441" r="16" fill="#2340ff" />
        <path d="M483,441 l5,5 l10,-11" fill="none" stroke="#f7f8fc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="518" y="448">
          Contrato de honorários fechado
        </text>
      </g>

      {/* Antes e depois */}
      <rect className="m2-ta__no" x="48" y="534" width="784" height="198" rx="8" />
      <text className="m2-ta__rotulo" x="72" y="570">
        CONSULTAS QUE VIRAM CONTRATO
      </text>
      <text className="m2-ta__pequeno" x="72" y="628">
        ANTES
      </text>
      <rect x="280" y="610" width="520" height="26" rx="4" fill="rgba(255,255,255,0.06)" />
      <rect className="m2-com__barra m2-com__barra--antes" x="280" y="610" width="170" height="26" rx="4" />
      <text className="m2-ta__pequeno" x="72" y="690">
        DEPOIS DO TREINAMENTO
      </text>
      <rect x="280" y="672" width="520" height="26" rx="4" fill="rgba(255,255,255,0.06)" />
      <rect className="m2-com__barra m2-com__barra--depois" x="280" y="672" width="390" height="26" rx="4" />
    </svg>
  );
}
