import Image from "next/image";
import {
  Target,
  AlertTriangle,
  Palette,
  Megaphone,
  Camera,
  Workflow,
  ListChecks,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { ReferenceImage } from "./ReferenceImage";

/* ── Conteúdo ─────────────────────────────────────────── */

const ativosFaltantes = [
  "Manual de marca ou guias de aplicação",
  "Arquivos de logo em alta resolução e fundo transparente",
  "Paleta de cores oficial",
  "Tipografias definidas",
  "Elementos gráficos proprietários",
  "Banco de imagens ou direcionamento fotográfico",
  "Ilustrações, ícones ou referências visuais consolidadas",
];

const propostaEquilibrio = [
  "Credibilidade e clareza",
  "Sofisticação compatível com o público jurídico",
  "Leitura rápida para mídias de performance",
  "Elementos visuais mais ricos para fortalecer a presença orgânica da marca",
  "Uso de ilustrações e recursos gráficos que apoiem a mensagem, sem comprometer a objetividade",
];

const canais = [
  {
    icon: Megaphone,
    label: "Anúncios pagos",
    goal: "A prioridade é performance: compreensão imediata, foco na mensagem principal e boa leitura em telas pequenas.",
    items: [
      "Composições mais limpas e objetivas",
      "Hierarquia visual forte",
      "Menor quantidade de elementos simultâneos",
      "Recursos gráficos usados para apoiar, e não disputar, a leitura",
      "Destaque visual para benefício, chamada principal e ação esperada",
      "Adaptação para formatos verticais, quadrados e stories",
    ],
  },
  {
    icon: Camera,
    label: "Instagram",
    goal: "O objetivo é construir percepção de marca e consistência visual ao longo do tempo, com linguagem mais elaborada.",
    items: [
      "Maior exploração de ilustrações e sistemas gráficos",
      "Carrosséis com narrativa visual",
      "Posts institucionais com acabamento mais sofisticado",
      "Consistência de grid e reconhecimento de marca",
      "Equilíbrio entre clareza informativa e construção de valor visual",
    ],
  },
];

const referencias = [
  {
    tag: "Referência 01",
    title: "Institucional contemporânea",
    desc: "Linguagem limpa, elegante e confiável; uso de cores sóbrias combinadas a um ponto de destaque, tipografia de alta legibilidade e estrutura visual organizada.",
    src: "/corus/ordem-1.jpg",
  },
  {
    tag: "Referência 02",
    title: "Ilustração aplicada ao jurídico",
    desc: "Uso de ilustrações modernas para humanizar temas jurídicos e financeiros, evitando imagens clichês e construindo uma comunicação mais proprietária.",
    src: "/corus/ordem-2.jpg",
  },
  {
    tag: "Referência 03",
    title: "Performance com clareza",
    desc: "Criativos de mídia paga com leitura rápida, contraste, hierarquia evidente e poucos elementos concorrendo pela atenção.",
    src: "/corus/ordem-3.jpg",
  },
  {
    tag: "Referência 04",
    title: "Presença editorial para Instagram",
    desc: "Carrosséis e posts estáticos com composições mais ricas, ritmo visual e elementos gráficos capazes de sustentar uma identidade reconhecível no feed.",
    src: "/corus/ordem-4.jpg",
  },
];

const maisReferencias = [
  "/corus/image%2067.jpg",
  "/corus/image%2068.jpg",
  "/corus/image%2069.jpg",
  "/corus/image%2070.jpg",
  "/corus/image%2071.jpg",
  "/corus/image%2072.jpg",
  "/corus/image%2073.jpg",
  "/corus/image%2074.jpg",
];

const fluxo = [
  { title: "KV / Direcionamento visual", desc: "Apresentação de referências visuais." },
  { title: "Aprovação do KV", desc: "Escolha e validação da direção visual que seguirá para produção." },
  { title: "Copy aprovada", desc: "Aplicação dos textos somente após sua aprovação pela frente responsável." },
  { title: "Arte final", desc: "Desenvolvimento das peças conforme KV e texto aprovados, com adequações por formato e canal." },
];

const responsabilidades = [
  "Desenvolvimento do KV e da direção visual",
  "Seleção e apresentação de referências",
  "Definição de sistemas gráficos aplicáveis aos criativos",
  "Atualização da aplicação visual da logo, removendo a borda desatualizada",
  "Desenvolvimento das artes finais após as aprovações necessárias",
  "Adaptação das peças para formatos previamente definidos",
];

/* ── Blocos reutilizáveis ─────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-2xl font-bold leading-tight tracking-tight text-transparent md:text-4xl"
      style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
    >
      {children}
    </h2>
  );
}

/* ── Página ───────────────────────────────────────────── */

export default function CorusCreditoPage() {
  return (
    <main className="min-h-screen bg-[#010f1c] text-white">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden px-6 pb-20 pt-14 sm:px-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, rgba(59,130,246,0.22) 0%, rgba(22,48,223,0.10) 35%, transparent 70%), #010f1c",
        }}
      >
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <Image
            src="/images/scale-logo.svg"
            alt="Scale Company"
            width={150}
            height={38}
            className="mb-10"
            priority
          />

          {/* Logo da Corus Crédito */}
          <Image
            src="/corus/logo-corus.png"
            alt="Corus Crédito"
            width={798}
            height={346}
            priority
            className="mb-8 h-auto w-[92px]"
          />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Proposta de Direção Visual · Corus Crédito
          </p>

          <h1
            className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-3xl font-bold leading-[1.1] tracking-tight text-transparent md:text-5xl"
            style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
          >
            Direcionamento de KV, Direção Visual e{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#1630DF] bg-clip-text text-transparent">
              Criativos
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Uma base visual consistente para orientar os criativos da Corus Crédito
            antes da produção das peças finais, reduzindo retrabalhos e assegurando
            consistência entre anúncios e conteúdos de Instagram.
          </p>
        </div>
      </section>

      {/* ── 1. Objetivo ──────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-10">
        <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 -translate-x-1/3 rounded-full bg-[radial-gradient(ellipse,rgba(22,48,223,0.18)_0%,transparent_70%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl">
          <SectionLabel>01 · Objetivo desta etapa</SectionLabel>
          <SectionTitle>Estabelecer e validar uma direção visual consistente</SectionTitle>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/80">
            <p>
              Esta etapa tem como objetivo estabelecer e validar uma direção visual
              consistente para a Corus Crédito antes da produção das peças finais.
            </p>
            <p>
              O KV (Key Visual) será a base visual para os criativos da marca,
              orientando elementos como estilo gráfico, composição, aplicação de marca,
              imagens, ilustrações, cores e hierarquia visual. A aprovação desse
              direcionamento reduz retrabalhos e assegura consistência entre anúncios e
              conteúdos de Instagram.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* ── 2. Contexto atual ────────────────────────────── */}
      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <SectionLabel>02 · Contexto atual dos ativos de marca</SectionLabel>
          <SectionTitle>Materiais de marca ainda limitados</SectionTitle>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/80">
            <p>
              No momento, os materiais de marca disponibilizados para criação são
              limitados à logo existente, recebida em baixa qualidade e com aplicação de
              fundo/borda que não representa a versão desejada para os novos materiais.
            </p>
            <p>Ainda não foram disponibilizados ativos estruturantes de identidade visual, como:</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ativosFaltantes.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <span className="text-white/85">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 border-l-2 border-l-blue-500/50 bg-white/[0.03] p-6">
            <p className="leading-relaxed text-white/85">
              Diante desse cenário, a primeira frente de criação deve ser a construção de
              uma proposta de KV. Ela permitirá definir uma linguagem visual coerente e
              aplicável aos diferentes formatos, sem antecipar decisões de arte final
              antes do alinhamento estético.{" "}
              <strong className="font-semibold text-white">
                Essa definição de KV não é a construção de uma identidade visual
              </strong>{" "}
              — é uma solução mais rápida para a situação atual.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Proposta de direção visual ────────────────── */}
      <section
        className="relative overflow-hidden border-y border-white/5 px-6 py-20 sm:px-10"
        style={{ background: "linear-gradient(135deg, #0b1740 0%, #010f1c 55%, #0a1330 100%)" }}
      >
        <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 translate-x-1/3 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.18)_0%,transparent_70%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl">
          <SectionLabel>
            <Palette className="h-4 w-4" /> 03 · Proposta de direção visual
          </SectionLabel>
          <SectionTitle>Formal, acessível e segura</SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            A direção visual deverá comunicar uma marca formal, acessível e segura, sem
            recorrer a códigos visuais excessivamente financeiros ou genéricos. A
            linguagem proposta buscará equilibrar:
          </p>

          <div className="mt-8 space-y-4">
            {propostaEquilibrio.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 font-bold text-blue-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-medium text-white/90">{item}</span>
              </div>
            ))}
          </div>

          <p className="mt-8 leading-relaxed text-white/70">
            A aplicação da logo será atualizada nas novas peças, removendo a borda/fundo
            desatualizado. Para a consolidação definitiva dessa aplicação, recomenda-se o
            envio futuro do arquivo original ou vetorial da marca.
          </p>
        </div>
      </section>

      {/* ── 4. Critérios visuais por canal ───────────────── */}
      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center">
              <SectionLabel>04 · Critérios visuais por canal</SectionLabel>
            </div>
            <SectionTitle>Cada canal com seu papel</SectionTitle>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {canais.map((canal) => (
              <div
                key={canal.label}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                    <canal.icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{canal.label}</h3>
                </div>
                <p className="mb-6 leading-relaxed text-white/70">{canal.goal}</p>
                <ul className="mt-auto space-y-3">
                  {canal.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                      <span className="text-white/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* ── 5. Referências visuais ───────────────────────── */}
      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl">
            <SectionLabel>05 · Referências visuais para aprovação</SectionLabel>
            <SectionTitle>Referências para facilitar a escolha de direção</SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              A apresentação de KV incluirá referências organizadas para facilitar a
              escolha de direção. As imagens abaixo são referências de outras marcas, com
              cores e tipografia semelhantes, mas não iguais.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <p className="text-sm leading-relaxed text-white/80">
                <strong className="font-semibold text-white">Importante:</strong> as
                referências abaixo devem ser escolhidas com base no layout e organização
                dos textos. Não considere o conteúdo e identidade visual.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {referencias.map((ref) => (
              <div
                key={ref.tag}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur"
              >
                <ReferenceImage src={ref.src} label={`${ref.tag} — ${ref.title}`} />
                <div className="pt-5">
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-blue-400">
                    {ref.tag}
                  </p>
                  <h3 className="mb-2 text-lg font-bold text-white">{ref.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{ref.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mais Referências */}
          <div className="mt-16">
            <h3
              className="text-xl font-bold tracking-tight text-white md:text-2xl"
              style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
            >
              Mais Referências
            </h3>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {maisReferencias.map((src, i) => (
                <ReferenceImage
                  key={src}
                  src={src}
                  label={`Referência ${String(i + 5).padStart(2, "0")}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Fluxo de criação ──────────────────────────── */}
      <section
        className="relative overflow-hidden border-y border-white/5 px-6 py-20 sm:px-10"
        style={{ background: "linear-gradient(135deg, #0b1740 0%, #010f1c 55%, #0a1330 100%)" }}
      >
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/3 rounded-full bg-[radial-gradient(ellipse,rgba(22,48,223,0.18)_0%,transparent_70%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl">
          <SectionLabel>
            <Workflow className="h-4 w-4" /> 06 · Fluxo de criação
          </SectionLabel>
          <SectionTitle>Decisões separadas, aprovadas no momento certo</SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            Para garantir qualidade, alinhamento e eficiência, a produção seguirá o fluxo
            abaixo. Ele separa as decisões de identidade, conteúdo e execução visual.
          </p>

          <div className="mt-10 space-y-4">
            {fluxo.map((etapa, i) => (
              <div key={etapa.title} className="flex items-stretch gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1630DF] font-bold text-white">
                    {i + 1}
                  </span>
                  {i < fluxo.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-white/10" aria-hidden="true" />
                  )}
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
                  <h3 className="mb-1 font-bold text-white">{etapa.title}</h3>
                  <p className="text-white/70">{etapa.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Responsabilidades ─────────────────────────── */}
      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <SectionLabel>
            <ListChecks className="h-4 w-4" /> 07 · Responsabilidades da frente criativa
          </SectionLabel>
          <SectionTitle>O que a frente de criação entrega</SectionTitle>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {responsabilidades.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <span className="text-white/85">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 border-l-2 border-l-blue-500/50 bg-white/[0.03] p-6">
            <p className="leading-relaxed text-white/85">
              A produção de arte final será orientada exclusivamente pelo KV validado e
              pelos textos aprovados. A construção desta base visual permitirá que os
              próximos criativos sejam produzidos com mais consistência, agilidade e
              aderência à percepção de marca desejada pela Corus Crédito.
            </p>
          </div>
        </div>
      </section>

      {/* ── Rodapé ───────────────────────────────────────── */}
      <section
        className="relative overflow-hidden border-t border-white/5 px-6 py-16 text-center sm:px-10"
        style={{ background: "linear-gradient(135deg, #3B82F6 0%, #1630DF 100%)" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(circle at top, rgba(255,255,255,0.18), transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            <Target className="h-4 w-4" /> Próximo passo
          </div>
          <h2
            className="mb-4 text-2xl font-bold text-white md:text-3xl"
            style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
          >
            Aprovação do direcionamento de KV
          </h2>
          <p className="mb-8 text-lg text-white/85">
            Validar a direção visual apresentada garante consistência, agilidade e menos
            retrabalho nas próximas etapas de criação.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-white/70">
            <span>Scale Company</span>
            <ArrowRight className="h-4 w-4" />
            <span>Corus Crédito</span>
          </div>
        </div>
      </section>
    </main>
  );
}
