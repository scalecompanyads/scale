import Image from "next/image";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import "./mktjuris-footer.css";

// Rodapé no padrão do institucional (src/components/Footer.tsx): preto,
// logo + chamada, bloco de contato, ícones sociais em quadrados e a faixa
// de baixo com direitos, CNPJ e políticas. Sem menu: LP de tráfego não abre
// portas para fora do funil; o único caminho é o formulário.
const REDES = [
  { label: "Instagram", href: "https://www.instagram.com/scalecompany_/", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://br.linkedin.com/company/scale-company-br", Icon: LinkedInIcon },
  { label: "Facebook", href: "https://www.facebook.com/p/Scale-Company-100083140584010/", Icon: FacebookIcon },
  { label: "YouTube", href: "https://www.youtube.com/@scalecompanyassessoria", Icon: YouTubeIcon },
];

export function LpFooter() {
  return (
    <footer className="mj-footer">
      <div className="mj-footer__top">
        <div className="mj-footer__brand">
          <Image
            src="/images/scale-logo.png"
            alt="Scale Company"
            width={160}
            height={50}
            className="mj-footer__logo"
          />
          <p className="mj-footer__headline">
            Seis frentes.
            <br />
            Um contrato.
          </p>
          <p className="mj-footer__text">
            Agende o diagnóstico e descubra onde o seu escritório perde contrato hoje. Sem
            compromisso, sem achismo.
          </p>
          <a href="#formulario" className="mj-btn mj-footer__cta">
            Agendar diagnóstico
            <svg className="mj-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </div>

        <div className="mj-footer__col">
          <span className="mj-footer__label">Vila Velha, ES</span>
          <div className="mj-footer__lines">
            <a href="mailto:contato@scalecompany.com.br">contato@scalecompany.com.br</a>
            <p>Av. Hugo Musso · Praia da Costa · Vila Velha, ES · 29101-280</p>
            <a href="tel:+5522997647844">(22) 99764-7844</a>
          </div>
        </div>

        <div className="mj-footer__col">
          <span className="mj-footer__label">Redes sociais</span>
          <ul className="mj-footer__social">
            {REDES.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mj-footer__social-link"
                >
                  <Icon className="mj-footer__social-icon" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mj-footer__bottom">
        <span>© {new Date().getFullYear()} Scale Company · CNPJ 44.021.911/0001-70</span>
        <div className="mj-footer__legal">
          <a href="/politica-de-privacidade">Política de privacidade</a>
          <a href="/termos-de-uso">Termos de uso</a>
        </div>
      </div>
    </footer>
  );
}
