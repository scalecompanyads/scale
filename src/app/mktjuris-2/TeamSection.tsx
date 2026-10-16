import Image from "next/image";
import { Contador } from "./Contador";

// Time por trás dos resultados (referência: "Team behind the results"):
// números grandes em lista à esquerda, foto da equipe à direita. Os números
// são os mesmos que a /mktjuris já afirma (faixas da hero, FAQ), e contam
// de zero quando entram na tela (Contador).
const numeros = [
  { valor: 700, prefixo: "+", sufixo: "", texto: "clientes atendidos pela Scale" },
  { valor: 100, prefixo: "+R$ ", sufixo: " mi", texto: "em honorários gerados para os escritórios" },
  { valor: 98, prefixo: "", sufixo: "%", texto: "de taxa de satisfação dos clientes" },
  { valor: 15, prefixo: "", sufixo: " dias", texto: "para a operação inteira ir ao ar" },
];

export function TeamSection() {
  return (
    <section className="m2-time" id="time" aria-labelledby="m2-time-title">
      <div className="m2-time__texto">
        <h2 id="m2-time-title" className="m2-display m2-time__titulo">
          <span className="m2-display__linha">Time por trás</span>
          <span className="m2-display__linha">
            dos <span className="m2-grad">resultados</span>
          </span>
        </h2>
        <p className="m2-time__sub">
          A tecnologia faz a escala. Quem responde pelo resultado do seu escritório é um time
          inteiro de especialistas.
        </p>

        <dl className="m2-time__numeros">
          {numeros.map((n) => (
            <div className="m2-time__linha" key={n.texto}>
              <dt>
                <Contador valor={n.valor} prefixo={n.prefixo} sufixo={n.sufixo} />
              </dt>
              <dd>{n.texto}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="m2-time__foto">
        <Image
          src="/equipe.jpeg"
          alt="Equipe da Scale Company"
          fill
          quality={90}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="m2-time__img"
        />
      </div>
    </section>
  );
}
