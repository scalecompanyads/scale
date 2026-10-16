import Image from "next/image";
import "./mktjuris-pilares.css";

// Logo abaixo da foto do time: os três pilares do trabalho, cada um com três
// entregas, e o botão para o formulário. As entregas repetem o que as outras
// LPs da Scale já afirmam (Provimento 205/2021, conversões de volta para a
// Meta, IA que envia o contrato); nada aqui é promessa nova.
const pilares = [
  {
    titulo: "Marketing jurídico estratégico",
    imagem: "/images/mktjuris-3/marketing-juridico.png",
    itens: [
      "Campanhas no Google e na Meta para as áreas com maior demanda do seu escritório.",
      "Criativos e landing pages escritos para a sua área, dentro das regras da OAB.",
      "Conversões enviadas de volta para a Meta: o algoritmo aprende com quem fechou contrato.",
    ],
  },
  {
    titulo: "CRM e vendas para advogados",
    imagem: "/images/mktjuris-3/crm-vendas.png",
    itens: [
      "CRM com cada cliente numa etapa, da primeira mensagem ao contrato assinado.",
      "Treinamento comercial para a sua equipe conduzir a conversa e fechar mais.",
      "Relatórios que mostram de onde vêm os contratos e quanto custa cada um.",
    ],
  },
  {
    titulo: "Automação e IA jurídica",
    imagem: "/images/mktjuris-3/automacao-ia.png",
    itens: [
      "Atendimento em segundos, a qualquer hora, inclusive nos finais de semana.",
      "Triagem automática: só chega ao seu WhatsApp quem tem perfil para contratar.",
      "A IA apresenta a proposta e envia o contrato de honorários para assinatura.",
    ],
  },
];

export function PilaresSection() {
  return (
    <section className="mj-pil" aria-label="O que entregamos">
      <div className="mj-pil__grid">
        {pilares.map((p) => (
          <article className="mj-panel mj-pil__card" key={p.titulo}>
            <div className="mj-pil__media" aria-hidden="true">
              <Image
                src={p.imagem}
                alt=""
                width={1254}
                height={1254}
                sizes="(min-width: 1024px) 22rem, calc(100vw - 2rem)"
                className="mj-pil__image"
              />
            </div>
            <div className="mj-pil__content">
              <h3 className="mj-pil__title">{p.titulo}</h3>
              <ul className="mj-pil__list">
                {p.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mj-pil__cta">
        <a href="#formulario" className="mj-btn">
          Quero receber mais informações
          <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
