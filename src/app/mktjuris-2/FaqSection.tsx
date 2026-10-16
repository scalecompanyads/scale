import "./mktjuris-faq.css";

// Perguntas frequentes, em formato editorial e fundo claro: título grande à
// esquerda (preso enquanto a lista rola, no desktop) e a lista numerada à
// direita. Acordeão nativo (<details>), sem JS. As
// respostas repetem o que as outras LPs da Scale já afirmam (15 dias para
// ir ao ar, Provimento 205/2021 da OAB, entregáveis). Nesta variante entram também o clone digital e a IA, que são
// o discurso de "operação completa" da página.
const perguntas = [
  {
    pergunta: "Em quanto tempo tudo começa a rodar?",
    resposta:
      "A implementação completa leva até 15 dias para ir ao ar: campanhas, landing page, criativos, CRM e automação de atendimento. Os primeiros leads qualificados chegam já nas primeiras semanas de anúncio ativo. O tempo até o contrato assinado varia com a área e o ticket do escritório, mas o sistema é desenhado para encurtar esse ciclo desde o primeiro dia.",
  },
  {
    pergunta: "Isso respeita o Código de Ética da OAB?",
    resposta:
      "Sim. Toda a comunicação (anúncios, landing page, criativos e mensagens automáticas) segue o caráter informativo e sóbrio exigido pelo Provimento 205/2021. Nada vai ao ar sem a validação e a aprovação do seu escritório.",
  },
  {
    pergunta: "O que exatamente vocês entregam?",
    resposta:
      "Tudo, em um lugar só: marketing e posicionamento, tráfego pago no Google e no Instagram, landing page, criativos (artes e vídeos), clone digital, atendimento e triagem com IA 24h, CRM para acompanhar cada cliente e treinamento comercial para a sua equipe fechar mais.",
  },
  {
    pergunta: "Vou precisar contratar outra empresa junto?",
    resposta:
      "Não. Marketing jurídico, tráfego pago, atendimento com IA, CRM, treinamento comercial e clone digital ficam com a Scale. Você não precisa de uma agência, um sistema e um freelancer separados, e um time só responde pelo resultado.",
  },
  {
    pergunta: "Como a IA faz a triagem dos contatos?",
    resposta:
      "Cada contato é respondido em segundos, a qualquer hora, por uma automação que faz as perguntas de triagem da sua área. Quem não tem perfil ou condição de contratar é filtrado ali; só quem tem real potencial chega ao WhatsApp do escritório, já com contexto.",
  },
  {
    pergunta: "Preciso ter equipe de marketing ou aparecer em vídeo?",
    resposta:
      "Não. A operação é nossa: estratégia, criação, anúncios, tecnologia e IA. Você recebe os contatos já triados e aprova o que vai ao ar. Para os vídeos, existe o clone digital: criado com IA a partir da sua imagem e da sua voz, sem você precisar gravar toda semana.",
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

export function FaqSection() {
  return (
    <section className="m2-faq" id="faq" aria-labelledby="m2-faq-title">
      <div className="m2-faq__head">
        <p className="m2-tag">[ Perguntas frequentes ]</p>
        <h2 id="m2-faq-title" className="m2-display m2-display--claro m2-faq__titulo">
          <span className="m2-display__linha">Antes de</span>
          <span className="m2-display__linha">
            <span className="m2-grad">agendar</span>
          </span>
        </h2>
        <p className="m2-faq__sub">O que sócios e gestores perguntam antes do diagnóstico.</p>
        <a href="#formulario" className="mj-btn m2-faq__cta">
          Agendar diagnóstico
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>

      <ol className="m2-faq__lista">
        {perguntas.map((item, i) => (
          <li key={item.pergunta}>
            <details className="m2-faq__item">
              <summary className="m2-faq__q">
                <span className="m2-faq__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="m2-faq__pergunta">{item.pergunta}</span>
                <span className="m2-faq__icone" aria-hidden="true" />
              </summary>
              <p className="m2-faq__a">{item.resposta}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
