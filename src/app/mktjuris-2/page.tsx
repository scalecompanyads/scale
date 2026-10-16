import { CasesSection } from "./CasesSection";
import { FaqSection } from "./FaqSection";
import { FrentesSection } from "./FrentesSection";
import { IntroScroll } from "./IntroScroll";
import { FormularioDobra, FormularioTelaCheia } from "./FormularioTelaCheia";
import { LogosSection } from "./LogosSection";
import { LpFooter } from "./LpFooter";
import { SectionThemeColor } from "./SectionThemeColor";
import { TeamSection } from "./TeamSection";
import "./mktjuris.css";
import "./mktjuris-2.css";

// /mktjuris-2: variante "tecnologia e visual sofisticado" da /mktjuris.
// Abre com a conversa presa na tela (IntroScroll), que faz as vezes de
// hero, e segue para o resto da página. O formulário aparece de dois
// jeitos, com o mesmo envio e o rastreio medido da /mktjuris: numa dobra
// logo depois das logos e em tela cheia, aberto por todo botão que aponta
// para #formulario.
//
// Onde houver <Placeholder>, falta produzir a imagem: o texto dele diz o
// que ela deve mostrar.

export default function MktJuris2Page() {
  return (
    <main className="mj-page m2-page">
      <IntroScroll />
      <LogosSection />
      {/* O formulário na própria página, em 100vh; os botões abrem o da
          tela cheia (FormularioTelaCheia, no fim). */}
      <FormularioDobra />
      <FrentesSection />
      <CasesSection />
      <TeamSection />
      <FaqSection />
      <LpFooter />

      {/* Formulário em tela cheia: abre por cima de tudo em qualquer link
          para #formulario; fechado, não renderiza nada. */}
      <FormularioTelaCheia />

      {/* Cor das barras do Safari seguindo a dobra em tela; não renderiza nada. */}
      <SectionThemeColor />
    </main>
  );
}
