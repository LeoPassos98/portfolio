import { ActionLink, ArrowIcon, Card } from "../../../components/ui/PortfolioUI";
import { osLoginUrl } from "../../../shared/lib/osLinks";
import dashboardScreenshot from "../../../assets/projects/sistema-os/dashboard-desktop.webp";

function ProjectScreenshot() {
  return (
    <div className="home-featured-screenshot w-full overflow-hidden rounded-2xl border border-border site-shadow-raised">
      <img
        src={dashboardScreenshot}
        alt="Dashboard do Sistema OS com indicadores e ordens de serviço em um ambiente demonstrativo."
        width={1440}
        height={900}
        loading="lazy"
        decoding="async"
        className="block h-auto"
      />
    </div>
  );
}

export function ServiceOrderProjectCard({ headingLevel = "h3" }: {
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <Card className="home-featured-project grid lg:grid-cols-2">
      <div className="flex flex-col p-4 sm:p-6 lg:p-8">
        <p className="text-primary text-sm font-semibold site-eyebrow uppercase">
          Projeto em destaque
        </p>
        <div className="flex flex-1 flex-col justify-center pt-4 sm:pt-5">
          <Heading className="text-heading">
            Sistema de Gestão de Ordens de Serviço
          </Heading>
          <div className="mt-4 lg:hidden">
            <ProjectScreenshot />
          </div>
          <p className="text-foreground mt-3 text-sm leading-6 sm:text-base">
            Aplicação full stack para centralizar clientes, equipe e ordens de
            serviço, com fluxos administrativos e operacionais protegidos por
            autenticação e regras de negócio reais.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ActionLink to="/projetos/sistema-os" variant="primary">
              Conhecer o projeto
              <ArrowIcon />
            </ActionLink>
            <ActionLink href={osLoginUrl} variant="secondary">
              Testar aplicação
            </ActionLink>
          </div>
        </div>
        <ul
          className="text-neutral mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs"
          aria-label="Tecnologias do projeto"
        >
          {["React", "TypeScript", "NestJS", "PostgreSQL"].map(
            (technology) => <li key={technology}>{technology}</li>,
          )}
        </ul>
      </div>
      <div className="home-featured-preview hidden items-center p-8 lg:flex">
        <ProjectScreenshot />
      </div>
    </Card>
  );
}
