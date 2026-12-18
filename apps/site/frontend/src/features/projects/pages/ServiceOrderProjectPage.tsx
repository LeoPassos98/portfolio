import { useEffect } from "react";
import { Link } from "react-router";
import logo from "../../../assets/projects/sistema-os/logo.svg";
import { PublicLayout } from "../../../components/layout/PublicLayout";
import { ActionLink, ArrowIcon } from "../../../components/ui/PortfolioUI";
import { osLoginUrl } from "../../../shared/lib/osLinks";
import { projectChallenges, projectScreens } from "../data/serviceOrderProject";
import { ProjectScreenshot } from "../components/ProjectScreenshot";

const repositoryUrl = "https://github.com/LeoPassos98/portfolio";

function DemoLink() {
  return (
    <ActionLink href={osLoginUrl} variant="primary" size="lg" className="projects-catalog-demo">
      Experimentar demo
      <ArrowIcon />
    </ActionLink>
  );
}

function ProjectHero() {
  return (
    <section className="os-case-hero" aria-labelledby="os-title">
      <div className="site-container">
        <nav aria-label="Caminho da página">
          <ol className="os-case-breadcrumb">
            <li><Link to="/projetos/" className="site-text-link">Projetos</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Sistema OS</li>
          </ol>
        </nav>
        <div className="os-case-hero-grid">
          <div className="os-case-intro">
            <div className="os-case-brand">
              <img src={logo} alt="" width={64} height={64} />
              <h1 id="os-title">Sistema OS</h1>
            </div>
            <p className="os-case-lead">Gestão de ordens de serviço</p>
            <p className="os-case-summary">
              Clientes, equipe e atendimentos em um só lugar, da abertura da ordem à conclusão do serviço.
            </p>
            <p className="os-case-meta">Projeto autoral em cenário simulado · Produto, interface e backend</p>
            <div className="os-case-actions">
              <DemoLink />
              <a className="site-text-link" href={repositoryUrl} target="_blank" rel="noreferrer">
                Ver código no GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="os-case-hero-preview">
            <ProjectScreenshot screen={projectScreens.orders} eager />
          </div>
        </div>
      </div>
    </section>
  );
}

const orderSteps = [
  { title: "Cadastrar cliente", description: "Reunir os dados de contato em um cadastro que pode ser consultado em novos atendimentos." },
  { title: "Abrir ordem", description: "Registrar a solicitação e vinculá-la ao cliente." },
  { title: "Atribuir responsável", description: "Definir quem acompanha ou executa o serviço." },
  { title: "Acompanhar até a conclusão", description: "Consultar a situação da ordem e o histórico de alterações." },
];

function ProjectWorkflow() {
  return (
    <section id="fluxo" aria-labelledby="os-workflow-title">
      <div className="site-container os-case-section">
        <div className="os-case-section-intro">
          <h2 id="os-workflow-title">Da solicitação à conclusão</h2>
          <p>
            No cenário simulado, uma pequena prestadora de serviços guardava informações em planilhas,
            mensagens e anotações. O Sistema OS reúne essas informações em um mesmo fluxo de atendimento.
          </p>
        </div>
        <ol className="os-case-workflow">
          {orderSteps.map((step, index) => (
            <li key={step.title}>
              <span className="os-case-step-number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="os-case-evidence-grid">
          <ProjectScreenshot screen={projectScreens.clients} />
          <ProjectScreenshot screen={projectScreens.dashboard} />
        </div>
      </div>
    </section>
  );
}

function ProjectChallenges() {
  return (
    <section id="desafios" className="os-case-decisions" aria-labelledby="os-decisions-title">
      <div className="site-container os-case-section">
        <div className="os-case-section-intro">
          <h2 id="os-decisions-title">Decisões por trás do sistema</h2>
          <p>
            Transformei as necessidades do cenário em requisitos, fluxos e regras de negócio.
            Quatro decisões mostram como esse trabalho chegou à implementação.
          </p>
        </div>

        <div className="os-case-decisions-grid">
          {projectChallenges.map((challenge) => (
            <article key={challenge.id} id={challenge.id} className="os-case-decision" aria-labelledby={`${challenge.id}-title`}>
              <h3 id={`${challenge.id}-title`}>{challenge.title}</h3>
              <dl>
                <div>
                  <dt>Problema</dt>
                  <dd>{challenge.problem}</dd>
                </div>
                <div>
                  <dt>Decisão</dt>
                  <dd>{challenge.decision}</dd>
                </div>
                <div>
                  <dt>Evidência</dt>
                  <dd>{challenge.evidence}</dd>
                </div>
              </dl>
              <details className="os-case-details">
                <summary>{challenge.screen ? "Ver captura e detalhes" : "Ver detalhes e código"}</summary>
                <div className="os-case-details-content">
                  {challenge.reasoning && <p>{challenge.reasoning}</p>}
                  {challenge.example && <p>{challenge.example}</p>}
                  {challenge.references && (
                    <ul className="os-case-code-links" aria-label="Evidências no código">
                      {challenge.references.map((reference) => (
                        <li key={reference.path}>
                          <a
                            href={`${repositoryUrl}/blob/main/apps/sistema-os/backend/src/${reference.path}`}
                            target="_blank"
                            rel="noreferrer"
                            className="site-text-link"
                          >
                            {reference.label} <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {challenge.screen && <ProjectScreenshot screen={challenge.screen} />}
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectResult() {
  return (
    <section id="resultado" aria-labelledby="os-result-title">
      <div className="site-container">
        <div className="os-case-result">
          <div>
            <h2 id="os-result-title">O que foi entregue</h2>
            <p>
              Uma aplicação web com cadastros, acompanhamento dos serviços, permissões por perfil
              e histórico de alterações. A demo permite experimentar esses fluxos com dados fictícios.
            </p>
          </div>
          <div>
            <h3>Como foi validado</h3>
            <p>
              Testes automatizados cobrem revogação de sessões, permissões e isolamento entre ambientes.
              Os fluxos também foram conferidos no navegador.
            </p>
            <p className="os-case-meta">
              React, TypeScript, NestJS, Prisma e PostgreSQL · Cloudflare e Northflank
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCallToAction() {
  return (
    <section className="os-case-demo" aria-labelledby="os-demo-title">
      <div className="site-container os-case-demo-inner">
        <div className="os-case-section-intro">
          <h2 id="os-demo-title">Experimente o Sistema OS</h2>
          <p>Na tela de entrada, gere um acesso temporário com dados de exemplo ou comece com um ambiente vazio.</p>
        </div>
        <DemoLink />
      </div>
    </section>
  );
}

function ServiceOrderProjectPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Sistema OS · Estudo de caso · Leonardo Passos";

    return () => {
      document.title = "Leonardo Passos · Desenvolvedor de Software";
    };
  }, []);

  return (
    <PublicLayout className="public-site--projects">
      <article className="os-case">
        <ProjectHero />
        <ProjectWorkflow />
        <ProjectChallenges />
        <ProjectResult />
        <ProjectCallToAction />
      </article>
    </PublicLayout>
  );
}

export { ServiceOrderProjectPage };
