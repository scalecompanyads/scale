// Animação do slide do CRM: um cliente andando pelo quadro até o contrato.
// Feita aqui, em SVG + CSS, no mesmo tom das outras. Ciclo de 6s, em loop:
//   10–30%  o card da Maria sai de "Novo lead" para "Consulta marcada";
//   40–60%  e de lá para "Contrato assinado" (o contador da coluna sobe);
//   62–90%  o aviso de contrato assinado aparece embaixo.
// Os contadores das colunas acompanham o card (dois números trocando de
// lugar em cada coluna, nos mesmos instantes).
const colunas = [
  { titulo: "NOVO LEAD", x: 48, cards: ["João Lima · Trabalhista", "Carla Dias · Família"] },
  { titulo: "CONSULTA MARCADA", x: 316, cards: ["Rafael Costa · Bancário"] },
  { titulo: "CONTRATO ASSINADO", x: 584, cards: ["Ana Reis · Cível", "Pedro Alves · INSS"] },
];

// [número, classe da animação que diz quando ele aparece]
const contadores: [number, string][][] = [
  [
    [3, "m2-crm__conta--ate-sair"],
    [2, "m2-crm__conta--depois-sair"],
  ],
  [
    [1, "m2-crm__conta--fora-meio"],
    [2, "m2-crm__conta--no-meio"],
  ],
  [
    [2, "m2-crm__conta--antes"],
    [3, "m2-crm__conta--depois"],
  ],
];

export function CrmAnimacao() {
  return (
    <svg className="m2-ta m2-crm" viewBox="0 0 880 780" role="img" aria-label="No CRM, cada cliente anda de etapa até o contrato assinado">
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
        [ CRM ]
      </text>
      <image href="/images/scale-logo.png" x="728" y="44" width="104" height="33" />

      {colunas.map((c, i) => (
        <g key={c.titulo}>
          <rect className="m2-ta__no" x={c.x} y="110" width="248" height="470" rx="8" />
          <text className="m2-ta__rotulo" x={c.x + 20} y="146">
            {c.titulo}
          </text>
          {contadores[i].map(([valor, classe]) => (
            <text key={classe} className={`m2-crm__conta ${classe}`} x={c.x + 228} y="147" textAnchor="end">
              {valor}
            </text>
          ))}
          {c.cards.map((card, j) => (
            <g key={card} className="m2-crm__card">
              <rect x={c.x + 16} y={(i === 0 ? 236 : 176) + j * 60} width="216" height="48" rx="6" />
              <text x={c.x + 32} y={(i === 0 ? 236 : 176) + j * 60 + 30}>
                {card}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* O card que anda: começa em "Novo lead" e vai até "Contrato". */}
      <g className="m2-crm__movel">
        <rect x="64" y="176" width="216" height="48" rx="6" />
        <circle cx="84" cy="200" r="5" />
        <text x="98" y="206">
          Maria Souza · INSS
        </text>
      </g>

      {/* Aviso de contrato assinado */}
      <g className="m2-crm__aviso">
        <rect x="48" y="612" width="784" height="120" rx="8" />
        <circle cx="96" cy="672" r="22" fill="#2340ff" />
        <path d="M86,672 l7,7 l13,-15" fill="none" stroke="#f7f8fc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text className="m2-crm__aviso-titulo" x="136" y="664">
          Contrato assinado
        </text>
        <text className="m2-ta__pequeno" x="136" y="692">
          MARIA SOUZA · VEIO DO INSTAGRAM
        </text>
        <text className="m2-ta__frase" x="808" y="680" textAnchor="end">
          Nenhum cliente perdido no WhatsApp.
        </text>
      </g>
    </svg>
  );
}
