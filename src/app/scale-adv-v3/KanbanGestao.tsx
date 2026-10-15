"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Card "Gestão" do Método: o quadro kanban do CRM da Scale, simplificado
// para o formato 3:4 (duas colunas e meia à vista). Um lead novo — a mesma
// Marina da conversa do card "Atendimento" — entra em "Novo lead" e anda pelo
// funil até "Com o advogado"; o quadro rola junto, e contagem e valor das
// colunas acompanham. Só anima com o card na tela; com movimento reduzido,
// mostra o quadro parado.
//
// É ilustração de produto, não print: nomes, telefones e valores são de
// exemplo (telefones mascarados).
type Tag = { texto: string; cor: string; escuro?: boolean };
type Lead = {
  nome: string;
  tags: Tag[];
  tel: string;
  desc: string;
  ini: string;
  data: string;
  msgs?: number;
};

const TAG = {
  consumidor: { texto: "Consumidor", cor: "#16a34a" },
  previdenciario: { texto: "Previdenciário", cor: "#2563eb" },
  familia: { texto: "Família", cor: "#db2777" },
  trabalhista: { texto: "Trabalhista", cor: "#f97316" },
  criminal: { texto: "Criminal", cor: "#dc2626" },
  bancario: { texto: "Bancário", cor: "#9333ea" },
  alta: { texto: "Alta", cor: "#ef4444" },
  media: { texto: "Média", cor: "#facc15", escuro: true },
  baixa: { texto: "Baixa", cor: "#6b7280" },
} satisfies Record<string, Tag>;

type Coluna = {
  nome: string;
  ponto: string;
  topo: string;
  fundo: string;
  /** Quantos leads a coluna tem além dos cards desenhados. */
  total: number;
  valor: number;
  leads: Lead[];
};

const colunas: Coluna[] = [
  {
    nome: "Novo lead",
    ponto: "#2563eb",
    topo: "#c9d9fd",
    fundo: "#eaf1ff",
    total: 3,
    valor: 0,
    leads: [
      { nome: "Fernanda Oliveira", tags: [TAG.previdenciario, TAG.media], tel: "(27) 9••••-3214", desc: "BPC/LOAS para filho autista", ini: "PJ", data: "22/09" },
      { nome: "Lucas Andrade", tags: [TAG.consumidor, TAG.baixa], tel: "(11) 9••••-0457", desc: "Voo cancelado sem reacomodação", ini: "GD", data: "21/09" },
    ],
  },
  {
    nome: "Em triagem",
    ponto: "#06b6d4",
    topo: "#a9ecf6",
    fundo: "#e4f8fc",
    total: 2,
    valor: 0,
    leads: [
      { nome: "Roberto Nunes", tags: [TAG.consumidor, TAG.baixa], tel: "(31) 9••••-1236", desc: "Cobrança indevida de operadora", ini: "BR", data: "23/09" },
      { nome: "Juliana Martins", tags: [TAG.bancario, TAG.media], tel: "(41) 9••••-6321", desc: "Descontos de consignado", ini: "PJ", data: "21/09", msgs: 1 },
    ],
  },
  {
    nome: "Qualificado",
    ponto: "#7c3aed",
    topo: "#d9cdfb",
    fundo: "#f0ebfd",
    total: 7,
    valor: 4000,
    leads: [
      { nome: "Carla Menezes", tags: [TAG.familia, TAG.alta], tel: "(21) 9••••-5874", desc: "Pensão alimentícia atrasada", ini: "BR", data: "23/09" },
      { nome: "Maria Souza", tags: [TAG.previdenciario, TAG.alta], tel: "(27) 9••••-4521", desc: "Aposentadoria negada pelo INSS", ini: "PJ", data: "24/09", msgs: 7 },
    ],
  },
  {
    nome: "Com o advogado",
    ponto: "#d946ef",
    topo: "#f5c0ee",
    fundo: "#fcebf9",
    total: 4,
    valor: 30000,
    leads: [
      { nome: "Pedro Alves", tags: [TAG.trabalhista, TAG.alta], tel: "(11) 9••••-3218", desc: "Horas extras não pagas", ini: "GD", data: "20/09", msgs: 1 },
      { nome: "Antônio Santos", tags: [TAG.previdenciario, TAG.alta], tel: "(71) 9••••-4587", desc: "Auxílio-doença cessado", ini: "PJ", data: "21/09", msgs: 1 },
    ],
  },
  {
    nome: "Consulta marcada",
    ponto: "#e11d48",
    topo: "#fbc2d2",
    fundo: "#fdebf0",
    total: 2,
    valor: 14000,
    leads: [
      { nome: "Patrícia Duarte", tags: [TAG.consumidor, TAG.baixa], tel: "(21) 9••••-3147", desc: "Bagagem extraviada", ini: "GD", data: "18/09" },
    ],
  },
];

const marina: Lead = {
  nome: "Marina R.",
  tags: [TAG.criminal, TAG.alta],
  tel: "(27) 9••••-7844",
  desc: "Irmão preso, precisa de advogado",
  ini: "IA",
  data: "15/10",
  msgs: 4,
};
const VALOR_MARINA = 5000;
// A partir de qual coluna o lead já tem honorário estimado.
const COLUNA_COM_VALOR = 2;

// Cada passo: espera (ms) e o estado que entra depois dela.
// pos = coluna onde a Marina está (-1 = ainda não chegou); rolagem = quantas
// colunas o quadro andou para a esquerda.
const roteiro: { espera: number; pos: number; rolagem: number }[] = [
  { espera: 900, pos: 0, rolagem: 0 },
  { espera: 1900, pos: 1, rolagem: 0 },
  { espera: 1600, pos: 1, rolagem: 1 },
  { espera: 750, pos: 2, rolagem: 1 },
  { espera: 1700, pos: 2, rolagem: 2 },
  { espera: 750, pos: 3, rolagem: 2 },
];
const PAUSA_FINAL = 3200;
const SAIDA = 450;

const MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)";

function assinarMovimento(aviso: () => void) {
  const mq = window.matchMedia(MOVIMENTO_REDUZIDO);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
}

const reais = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;

function CardLead({ lead, destaque = false }: { lead: Lead; destaque?: boolean }) {
  return (
    <div className={`sv3-kb__card${destaque ? " sv3-kb__card--destaque" : ""}`}>
      <div className="sv3-kb__tags">
        {lead.tags.map((t) => (
          <span
            key={t.texto}
            className="sv3-kb__tag"
            style={{ background: t.cor, color: t.escuro ? "#1c1f2a" : "#fff" }}
          >
            {t.texto}
          </span>
        ))}
      </div>
      <span className="sv3-kb__nome">{lead.nome}</span>
      <span className="sv3-kb__linha">
        <svg className="sv3-kb__ico" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
        </svg>
        <span className="sv3-kb__txt">{lead.tel}</span>
      </span>
      <span className="sv3-kb__linha">
        <span className="sv3-kb__ico sv3-kb__ico--doc" />
        <span className="sv3-kb__txt">{lead.desc}</span>
      </span>
      <span className="sv3-kb__pe">
        <span className={`sv3-kb__resp${lead.ini === "IA" ? " sv3-kb__resp--ia" : ""}`}>{lead.ini}</span>
        {lead.msgs ? <span className="sv3-kb__msgs">▰ {lead.msgs}</span> : null}
        <span className="sv3-kb__data">{lead.data}</span>
      </span>
    </div>
  );
}

export function KanbanGestao() {
  const raiz = useRef<HTMLDivElement>(null);
  const [passo, setPasso] = useState(-1);
  const [saindo, setSaindo] = useState(false);
  const [ativo, setAtivo] = useState(false);
  const estatico = useSyncExternalStore(
    assinarMovimento,
    () => window.matchMedia(MOVIMENTO_REDUZIDO).matches,
    () => false,
  );

  useEffect(() => {
    if (estatico) return;
    const el = raiz.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setAtivo(e.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [estatico]);

  useEffect(() => {
    if (!ativo || estatico) return;
    let cancelado = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const esperar = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });

    (async () => {
      while (!cancelado) {
        setSaindo(false);
        setPasso(-1);
        for (let i = 0; i < roteiro.length; i++) {
          await esperar(roteiro[i].espera);
          if (cancelado) return;
          setPasso(i);
        }
        await esperar(PAUSA_FINAL);
        if (cancelado) return;
        setSaindo(true);
        await esperar(SAIDA);
      }
    })();

    return () => {
      cancelado = true;
      timers.forEach(clearTimeout);
    };
  }, [ativo, estatico]);

  // Com movimento reduzido, o quadro fica parado com a Marina já triada.
  const atual = estatico ? { pos: 1, rolagem: 0 } : passo >= 0 ? roteiro[passo] : { pos: -1, rolagem: 0 };
  const anterior = !estatico && passo > 0 ? roteiro[passo - 1].pos : -1;
  // Coluna de onde a Marina acabou de sair (para o espaço dela fechar suave).
  const de = anterior !== atual.pos ? anterior : -1;

  return (
    <div className="sv3-kb" ref={raiz} aria-hidden="true">
      <div className="sv3-kb__top">
        <span className="sv3-kb__logo">SC</span>
        <span className="sv3-kb__funil">Captação ▾</span>
        <span className="sv3-kb__novo">+ Novo lead</span>
      </div>

      <div className={`sv3-kb__quadro${saindo ? " sv3-kb__quadro--saindo" : ""}`}>
        <div className="sv3-kb__trilho" style={{ "--sv3-kb-rolagem": atual.rolagem } as React.CSSProperties}>
          {colunas.map((col, i) => {
            const temMarina = atual.pos === i;
            const total = col.total + (temMarina ? 1 : 0);
            const valor = col.valor + (temMarina && i >= COLUNA_COM_VALOR ? VALOR_MARINA : 0);
            return (
              <div className="sv3-kb__col" key={col.nome} style={{ background: col.fundo }}>
                <div className="sv3-kb__cab" style={{ background: col.topo }}>
                  <span className="sv3-kb__ponto" style={{ background: col.ponto }} />
                  <span className="sv3-kb__colnome">{col.nome}</span>
                  <span className="sv3-kb__qtd" key={total}>
                    {total}
                  </span>
                  <span className="sv3-kb__valor" key={`v${valor}`}>
                    {reais(valor)}
                  </span>
                </div>
                <div className="sv3-kb__cards">
                  {temMarina ? (
                    <div
                      className={`sv3-kb__slot ${i === 0 || estatico ? "sv3-kb__slot--chega" : "sv3-kb__slot--move"}`}
                      key={`entra-${i}`}
                    >
                      <CardLead lead={marina} destaque />
                    </div>
                  ) : null}
                  {de === i ? (
                    <div className="sv3-kb__slot sv3-kb__slot--sai" key={`sai-${i}`}>
                      <CardLead lead={marina} destaque />
                    </div>
                  ) : null}
                  {col.leads.map((lead) => (
                    <div className="sv3-kb__slot" key={lead.nome}>
                      <CardLead lead={lead} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
