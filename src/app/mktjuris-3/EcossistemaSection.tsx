import Image from "next/image";
import { VideosCarrossel } from "./VideosCarrossel";
import "./mktjuris-ecossistema.css";

// Dobra "Nosso ecossistema": três faixas de largura total, cada uma com uma
// foto de fundo em preto e branco escurecida, um painel de texto e (nas duas
// últimas) uma mídia ao lado, alternando o lado. Estrutura da referência E3;
// o conteúdo é só da Scale, com arquivos que já existem no site (os mesmos
// da /scale-adv-v3, não cópias).

type Faixa = {
  id: string;
  fundo: string;
  titulo: string;
  texto: string;
  midia?: React.ReactNode;
  // Mídia à esquerda do painel (no desktop); no celular ela vem embaixo.
  midiaAntes?: boolean;
};

const faixas: Faixa[] = [
  {
    id: "socios",
    fundo: "/images/scale-adv-v3/hero-socios.jpg",
    titulo: "Sócios à frente de cada operação",
    texto:
      "A Scale nasceu dentro do marketing jurídico e segue conduzida pelos próprios sócios. São mais de 700 escritórios atendidos com o mesmo cuidado de quem começou do zero.",
  },
  {
    id: "depoimento",
    fundo: "/images/scale-adv-v3/implementacao-call-poster.webp",
    titulo: "Quem roda a máquina conta",
    texto:
      "Depoimentos de escritórios clientes depois de colocar a operação de captação para rodar: o que mudou na agenda, nos contratos e na rotina do time. Arraste para o lado ou use as setas.",
    midiaAntes: true,
    midia: <VideosCarrossel />,
  },
  {
    id: "tecnologia",
    fundo: "/images/scale-adv-v3/tecnologia-ecossistema.jpg",
    titulo: "Tecnologia própria, tudo conectado",
    texto:
      "Anúncios, CRM com funil de vendas, WhatsApp, IA e automação, relatórios e treinamentos para a sua equipe numa plataforma só. Você acompanha cada lead do clique ao contrato.",
    midia: (
      <Image
        src="/images/scale-adv-v3/tecnologia-ecossistema.jpg"
        alt="Ecossistema da Scale: anúncios, contatos e leads, relatórios, IA e automação, CRM com funil de vendas, WhatsApp e treinamentos conectados à plataforma"
        width={2035}
        height={1084}
        quality={90}
        sizes="(min-width: 1024px) 36rem, 100vw"
        className="mj-eco__img"
      />
    ),
  },
];

export function EcossistemaSection() {
  return (
    <section className="mj-eco" id="ecossistema" aria-labelledby="mj-eco-title">
      <div className="mj-eco__head">
        <h2 id="mj-eco-title" className="mj-eco__title">
          Nosso ecossistema
        </h2>
        <p className="mj-eco__sub">
          Nossa maior alavanca é o crescimento dos escritórios parceiros. Por isso construímos um
          ecossistema que acompanha o seu escritório do marketing à gestão.
        </p>
      </div>

      <div className="mj-eco__faixas">
        {faixas.map((f) => (
          <article
            className={`mj-eco__faixa${f.midia ? "" : " mj-eco__faixa--solo"}${f.midiaAntes ? " mj-eco__faixa--inv" : ""}`}
            key={f.id}
          >
            <div className="mj-eco__fundo" aria-hidden="true">
              <Image src={f.fundo} alt="" fill quality={80} sizes="100vw" className="mj-eco__fundo-img" />
            </div>

            <div className="mj-eco__inner">
              <div className="mj-eco__painel">
                <h3 className="mj-eco__painel-title">{f.titulo}</h3>
                <p className="mj-eco__painel-text">{f.texto}</p>
              </div>
              {f.midia ? (
                <div className={`mj-eco__midia mj-eco__midia--${f.id}`}>{f.midia}</div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
