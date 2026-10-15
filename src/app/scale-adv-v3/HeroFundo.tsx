// Fundo da hero: preto com um brilho cinza no canto superior esquerdo,
// faixas diagonais em azul Scale que somem para baixo, um grão fino e uma
// grade de pontos. Só CSS (scale-adv-v3.css, "Fundo da hero"): nenhuma
// imagem é baixada e nada roda no navegador.
//
// Adaptado do "elegant-dark-pattern" do 21st.dev: lá as faixas eram ciano
// e o grão vinha de um PNG no CDN deles; aqui o azul é o da marca e o grão é
// um SVG embutido no CSS.
export function HeroFundo() {
  return (
    <div className="sv3-hero__fundo" aria-hidden="true">
      <div className="sv3-fundo__brilho">
        <span className="sv3-fundo__faixa" />
        <span className="sv3-fundo__faixa" />
        <span className="sv3-fundo__faixa" />
        <span className="sv3-fundo__faixa" />
        <span className="sv3-fundo__faixa" />
      </div>
      <div className="sv3-fundo__grao" />
      <div className="sv3-fundo__pontos" />
    </div>
  );
}
