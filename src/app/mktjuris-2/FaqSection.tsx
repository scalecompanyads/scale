import "./mktjuris-faq.css";

// Dobra 5: perguntas frequentes. Acordeão nativo (<details>), sem JS. As
// respostas repetem o que as outras LPs da Scale já afirmam (15 dias para
// ir ao ar, Provimento 205/2021 da OAB, entregáveis, exclusividade por
// região). Nesta variante entram também o clone digital e a IA, que são
// o discurso de "operação completa" da página.
const perguntas = [
  {
    pergunta: "Em quanto tempo a máquina começa a rodar?",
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
      "Tudo, em um lugar só: marketing e posicionamento, tráfego pago no Google e na Meta, landing page de conversão, criativos (artes e vídeos), clone digital, inteligência artificial na triagem e no atendimento 24h, CRM para acompanhar cada lead e treinamento comercial para a sua equipe fechar mais.",
  },
  {
    pergunta: "Vou precisar contratar outra empresa junto?",
    resposta:
      "Não. É exatamente isso que a Scale elimina. Marketing, tráfego, comercial, CRM, IA e clone ficam com um time só, que responde pelo resultado inteiro. Sem agência de um lado, software do outro e você no meio tentando fazer tudo conversar.",
  },
  {
    pergunta: "Como funciona o filtro de curiosos?",
    resposta:
      "Cada contato é respondido em segundos, a qualquer hora, por uma automação que faz as perguntas de triagem da sua área. Quem não tem perfil ou condição de contratar é filtrado ali; só quem tem real potencial chega ao WhatsApp do escritório, já com contexto.",
  },
  {
    pergunta: "Preciso ter equipe de marketing ou aparecer em vídeo?",
    resposta:
      "Não. A operação é nossa: estratégia, criação, mídia, tecnologia, IA e otimização. Você recebe os leads qualificados e participa das decisões e aprovações. Para o vídeo, existe o clone digital: a sua imagem e a sua voz no conteúdo, sem você precisar gravar toda semana.",
  },
  {
    pergunta: "Vocês atendem qualquer área do direito?",
    resposta:
      "Atendemos as principais áreas com demanda digital: previdenciário, trabalhista, família e sucessões, criminal, empresarial, tributário, imobiliário e cível. Trabalhamos com exclusividade por região, então o diagnóstico também confirma se a sua praça está disponível.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Depende da estrutura do escritório e da meta de contratos. Por isso o primeiro passo é o diagnóstico: entendemos o cenário e desenhamos um plano de captação personalizado, com investimento em mídia e escopo dimensionados para o seu caso.",
  },
];

export function FaqSection() {
  return (
    <section className="mj-faq" id="faq" aria-labelledby="mj-faq-title">
      <div className="mj-faq__head">
        <h2 id="mj-faq-title" className="mj-faq__title">
          Perguntas frequentes
        </h2>
        <p className="mj-faq__sub">
          O que sócios e gestores perguntam antes de agendar o diagnóstico.
        </p>
      </div>

      <div className="mj-faq__list">
        {perguntas.map((item) => (
          <details className="mj-faq__item" key={item.pergunta}>
            <summary className="mj-faq__q">
              <span>{item.pergunta}</span>
              <svg className="mj-faq__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="mj-faq__a">{item.resposta}</p>
          </details>
        ))}
      </div>

      <div className="mj-faq__cta">
        <a href="#formulario" className="mj-btn">
          Agendar diagnóstico
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
