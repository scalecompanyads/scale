import Image from "next/image";

// Fechamento da página (referência: "I develop not just websites"): uma
// frase final gigante e o convite com o botão. Sem rodapé (pedido de
// 16/10/2026): LP de tráfego não abre portas para fora do funil; o único
// caminho é o formulário.
export function LpFooter() {
  return (
    <section className="m2-fecho" aria-labelledby="m2-fecho-title">
      <p className="m2-tag">[ Obrigado por chegar até aqui ]</p>
      <h2 id="m2-fecho-title" className="m2-display m2-display--fecho">
        <span className="m2-display__linha">Não entregamos só</span>
        <span className="m2-display__linha m2-display__linha--recuo">
          <span className="m2-grad">marketing,</span>
        </span>
        <span className="m2-display__linha">entregamos o escritório</span>
        <span className="m2-display__linha">funcionando.</span>
      </h2>
      <div className="m2-fecho__convite">
        {/* Só o ícone: o quadrado da esquerda do logo, recortado no CSS. */}
        <span className="m2-fecho__logo">
          <Image src="/images/scale-logo.png" alt="Scale Company" fill sizes="11rem" quality={90} />
        </span>
        <p>
          Quer ver isso rodando no seu escritório? Agende o diagnóstico e receba
          o plano de captação. Sem compromisso.
        </p>
        <a href="#formulario" className="mj-btn">
          Agendar diagnóstico
          <svg
            className="mj-btn__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
