import { useEffect } from "react";
import { PublicLayout } from "../../../components/layout/PublicLayout";
import { Card } from "../../../components/ui/PortfolioUI";
import { osLoginUrl } from "../../../shared/lib/osLinks";
import { ProjectCatalogCard } from "../components/ProjectCatalogCard";
import type { CatalogProject } from "../components/ProjectCatalogCard";
import { projectScreens } from "../data/serviceOrderProject";

const projects = [
  {
    name: "Sistema OS",
    category: "Aplicação web · Gestão de serviços",
    summary: "Organize clientes e equipe, atribua responsáveis e acompanhe as ordens de serviço da abertura à conclusão.",
    preview: projectScreens.orders,
    technologies: ["React", "TypeScript", "NestJS", "PostgreSQL"],
    caseStudyPath: "/projetos/sistema-os",
    demoUrl: osLoginUrl,
  },
] satisfies CatalogProject[];

const upcomingMessages = [
  "O próximo projeto vai aparecer aqui.",
  "Mais aplicações a caminho.",
  "Novos estudos de caso em breve.",
];

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Projetos · Leonardo Passos";

    return () => {
      document.title = "Leonardo Passos · Desenvolvedor de Software";
    };
  }, []);

  return (
    <PublicLayout className="public-site--projects">
      <section className="projects-page" aria-labelledby="projects-title">
        <div className="site-container">
          <header className="projects-page-heading">
            <h1 id="projects-title">Projetos</h1>
            <p>
              Conheça as aplicações que desenvolvi e as decisões por trás de cada uma.
            </p>
          </header>
          <ul className="projects-page-list" aria-label="Projetos do portfólio">
            {projects.map((project) => (
              <li key={project.caseStudyPath}>
                <ProjectCatalogCard {...project} />
              </li>
            ))}
            {upcomingMessages.map((message) => (
              <li key={message}>
                <Card className="projects-catalog-placeholder">
                  <h2>Em breve</h2>
                  <p>{message}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PublicLayout>
  );
}
