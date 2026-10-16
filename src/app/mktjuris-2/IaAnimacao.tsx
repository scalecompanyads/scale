// Animação do slide da IA: "enquanto você dorme". Feita aqui, em SVG + CSS,
// no mesmo tom das outras (TrafegoAnimacao). Ciclo de 7s, em loop:
//   5–45%   a conversa de madrugada (cliente e IA, uma mensagem por vez);
//   10–70%  a ficha do caso vai se completando, etapa por etapa;
//   55%     o contrato de honorários vai para assinatura dentro da conversa;
//   60–75%  a assinatura é desenhada e o contrato fecha às 02:31.
// O relógio e o "offline" do advogado ficam fixos: a cena é de madrugada.
// Ciclos encurtados em 16/10/2026 (pedido: animações mais rápidas): os
// tempos acima são proporções do ciclo, que hoje é de 7s.
const conversa = [
  { lado: "in", y: 150, linhas: ["Oi, meu pai foi demitido e", "não recebeu a rescisão."] },
  { lado: "out", y: 236, linhas: ["Sinto muito. Ele tinha carteira", "assinada? Há quanto tempo?"] },
  { lado: "in", y: 322, linhas: ["Sim, 6 anos. Foi semana passada."] },
  { lado: "out", y: 390, linhas: ["Dá para agir. Te enviei o contrato", "de honorários para assinar aqui."] },
] as const;

const etapas = ["Atendimento", "Triagem do caso", "Proposta", "Contrato enviado", "Contrato assinado"];

export function IaAnimacao() {
  return (
    <svg className="m2-ta m2-ia" viewBox="0 0 880 780" role="img" aria-label="De madrugada, a IA atende o cliente, faz a triagem, envia o contrato de honorários e ele é assinado antes de o advogado acordar">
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
        [ ATENDIMENTO COM IA ]
      </text>
      {/* Lua + relógio + advogado offline */}
      <path d="M746,50 a14,14 0 1,0 14,20 a11,11 0 1,1 -14,-20 z" fill="#8ccfff" />
      <text className="m2-ia__hora" x="832" y="70" textAnchor="end">
        02:14
      </text>
      <circle cx="568" cy="64" r="4" fill="#4a4f5c" />
      <text className="m2-ta__pequeno" x="580" y="68">
        ADVOGADO · OFFLINE
      </text>

      {/* Conversa */}
      <rect className="m2-ta__no" x="48" y="110" width="500" height="460" rx="8" />
      {conversa.map((m, i) => {
        const largura = 330;
        const x = m.lado === "in" ? 68 : 548 - 20 - largura;
        const altura = 24 + m.linhas.length * 22;
        return (
          <g key={i} className={`m2-ia__msg m2-ia__msg--${i + 1} m2-ia__msg--${m.lado}`}>
            <rect x={x} y={m.y} width={largura} height={altura} rx="8" />
            {m.lado === "out" ? (
              <text className="m2-ia__autor" x={x + 16} y={m.y - 8}>
                ✦ IA DA SCALE
              </text>
            ) : null}
            {m.linhas.map((l, j) => (
              <text key={l} x={x + 16} y={m.y + 30 + j * 22}>
                {l}
              </text>
            ))}
          </g>
        );
      })}
      {/* Contrato enviado dentro da conversa */}
      <g className="m2-ia__doc">
        <rect x="198" y="478" width="330" height="70" rx="8" />
        <rect x="214" y="492" width="32" height="42" rx="3" fill="#f7f8fc" />
        <line x1="221" y1="504" x2="239" y2="504" stroke="#2340ff" strokeWidth="2" />
        <line x1="221" y1="512" x2="239" y2="512" stroke="#2340ff" strokeWidth="2" />
        <line x1="221" y1="520" x2="233" y2="520" stroke="#2340ff" strokeWidth="2" />
        <text className="m2-ia__doc-titulo" x="260" y="508">
          Contrato de honorários.pdf
        </text>
        <text className="m2-ta__pequeno m2-ta__pequeno--azul" x="260" y="532">
          ENVIADO PARA ASSINATURA
        </text>
      </g>

      {/* Ficha do caso */}
      <rect className="m2-ta__no" x="572" y="110" width="260" height="460" rx="8" />
      <text className="m2-ta__rotulo" x="596" y="146">
        FICHA DO CASO
      </text>
      {etapas.map((e, i) => (
        <g key={e} className={`m2-ia__etapa m2-ia__etapa--${i + 1}`}>
          <circle cx="608" cy={200 + i * 74} r="12" />
          <path d={`M602,${200 + i * 74} l4,4 l8,-9`} />
          <text x="632" y={205 + i * 74}>
            {e}
          </text>
        </g>
      ))}

      {/* Assinatura */}
      <rect className="m2-ta__no" x="48" y="598" width="784" height="134" rx="8" />
      <text className="m2-ta__rotulo" x="72" y="632">
        CONTRATO ASSINADO · 02:31
      </text>
      <path
        className="m2-ia__assinatura"
        d="M76,700 c18,-36 30,-36 26,-6 c-3,22 14,-30 30,-22 c12,6 -6,30 8,26 c16,-4 18,-30 34,-26 c14,4 2,24 18,22 c20,-2 26,-18 48,-16"
      />
      <line x1="72" y1="712" x2="300" y2="712" stroke="rgba(255,255,255,0.18)" />
      <text className="m2-ta__frase m2-ia__fim" x="808" y="680" textAnchor="end">
        Você acorda com o
      </text>
      <text className="m2-ta__frase m2-ia__fim" x="808" y="708" textAnchor="end">
        contrato assinado.
      </text>
    </svg>
  );
}
