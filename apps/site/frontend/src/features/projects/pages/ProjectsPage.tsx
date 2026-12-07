import { useEffect } from "react";
import { Link } from "react-router";
import { PublicLayout } from "../../../components/layout/PublicLayout";
import { ArrowIcon } from "../../../components/ui/PortfolioUI";
import { ServiceOrderProjectCard } from "../components/ServiceOrderProjectCard";

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Projetos · Leonardo Passos";

    return () => {
      document.title = "Leonardo Passos · Desenvolvedor de Software";
    };
  }, []);

  return (
    <PublicLayout headerContactHref="/#contato">
      <article className="projects-page">
        <div className="site-container">
          <Link to="/" className="site-text-link inline-flex items-center gap-2 text-sm">
            <span className="rotate-180" aria-hidden="true"><ArrowIcon /></span>
            Voltar ao início
          </Link>
          <header className="projects-page-heading">
            <p className="text-primary text-sm font-semibold site-eyebrow uppercase">
              Projetos
            </p>
            <h1 className="text-heading mt-4">Soluções que saíram do papel.</h1>
            <p className="text-foreground mt-5 text-lg leading-8">
              Conheça meus projetos e as decisões que orientaram cada solução,
              do problema inicial à implementação.
            </p>
          </header>
          <ul className="projects-page-list" aria-label="Projetos do portfólio">
            <li>
              <ServiceOrderProjectCard headingLevel="h2" />
            </li>
          </ul>
        </div>
      </article>
    </PublicLayout>
  );
}
