import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import colorLogo from "../../assets/brand/logo_name.svg";
import whiteLogo from "../../assets/brand/logo_name_all_white.svg";
import colorSymbol from "../../assets/brand/logo_symbol.svg";
import whiteSymbol from "../../assets/brand/logo_symbol_all_white.svg";
import { ActionLink, ArrowIcon, Button } from "../ui/PortfolioUI";

type Theme = "light" | "dark";
const themeKey = "portfolio-theme";
const sections = [
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];

function ThemeIcon({ dark }: { dark: boolean }) {
  return (
    <svg
      className="site-theme-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>
      ) : (
        <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z" />
      )}
    </svg>
  );
}

function PublicHeader({ theme, onToggleTheme, contactHref }: {
  theme: Theme;
  onToggleTheme: () => void;
  contactHref: string;
}) {
  return (
    <header className="site-header">
      <div className="site-container site-header-frame">
        <div className="site-header-brand-group">
          <Link to="/" aria-label="Leonardo Passos · início" className="site-brand">
            <picture>
              <source media="(width < 48rem)" srcSet={theme === "dark" ? whiteSymbol : colorSymbol} />
              <img src={theme === "dark" ? whiteLogo : colorLogo} alt="" />
            </picture>
          </Link>
        </div>
        <ActionLink
          href={contactHref}
          variant="tertiary"
          className="site-header-contact"
          aria-label="Entrar em contato"
          title="Entrar em contato"
          onClick={(event) => {
            if (event.detail > 0 && matchMedia("(width < 48rem)").matches) {
              event.currentTarget.blur();
            }
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
            <path d="M7 8h10M7 12h7" />
          </svg>
          <span className="site-header-contact-label">Entrar em contato</span>
        </ActionLink>
        <div className="site-header-actions">
          <Button
            className="site-theme-button"
            variant="tertiary"
            title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            <ThemeIcon dark={theme === "dark"} />
          </Button>
        </div>
      </div>
    </header>
  );
}

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* Theme still works when browser storage is unavailable. */
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function HomeFooterContent() {
  return (
    <div className="site-container site-footer-home-content">
      <a
        href="#portfolio-top"
        className="site-footer-home-brand"
        aria-label="Leonardo Passos · início"
      >
        <img src={whiteSymbol} alt="" width={36} height={36} />
        <span>
          <strong>Leonardo Passos</strong>
          <span>Desenvolvedor de Software</span>
        </span>
      </a>
      <p className="site-footer-home-copyright">
        © {new Date().getFullYear()} Leonardo Passos
      </p>
      <ActionLink
        href="#portfolio-top"
        variant="secondary"
        size="sm"
        className="site-footer-home-top"
        aria-label="Voltar ao topo"
      >
        <span>Voltar ao topo</span>
        <ArrowIcon />
      </ActionLink>
    </div>
  );
}

function PublicLayout({ children, headerContactHref = "/#contato" }: {
  children: ReactNode;
  headerContactHref?: string;
}) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const sectionHref = (section: string) =>
    pathname === "/" ? `#${section}` : `/#${section}`;

  useEffect(() => {
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      /* Optional preference. */
    }
  }, [theme]);

  function navLinks() {
    return sections.map((section) => (
      <a
        key={section.id}
        href={sectionHref(section.id)}
        className="site-nav-link"
        aria-current={
          !isHome && section.id === "projetos" ? "page" : undefined
        }
      >
        {section.label}
      </a>
    ));
  }

  return (
    <div
      className={`portfolio-theme public-site${isHome ? " public-site--home" : ""}`}
      data-theme={theme}
      id="portfolio-top"
    >
      <a href="#conteudo" className="site-skip">
        Pular para o conteúdo
      </a>
      <PublicHeader
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        contactHref={headerContactHref}
      />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <footer
        className={`portfolio-theme site-footer${isHome ? " site-footer--home" : ""}`}
        data-theme="dark"
      >
        {isHome ? <HomeFooterContent /> : (
          <div className="site-container">
            <div className="site-footer-grid">
              <div className="site-footer-brand">
                <Link
                  to="/"
                  aria-label="Leonardo Passos · início"
                  className="site-brand"
                >
                  <img src={whiteLogo} alt="" />
                </Link>
                <p>Desenvolvedor de Software · Produtos web completos</p>
              </div>
              <nav aria-label="Navegação do rodapé">{navLinks()}</nav>
              <a
                className="site-text-link"
                href="https://github.com/LeoPassos98"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
            <div className="site-footer-bottom">
              <p>© {new Date().getFullYear()} Leonardo Passos</p>
              <a href="#portfolio-top" className="site-text-link">
                Voltar ao topo ↑
              </a>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}

export { PublicLayout };
