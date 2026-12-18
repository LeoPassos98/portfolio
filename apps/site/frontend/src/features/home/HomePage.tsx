import { useEffect, useState } from "react";
import { PublicLayout } from "../../components/layout/PublicLayout";
import { ActionLink, ArrowIcon, Button, Card } from "../../components/ui/PortfolioUI";
import { HomeLogoSlot, HomeScrollLogo } from "./motion/HomeScrollLogo";
import { WorkingPrinciplesSection } from "./process/WorkingPrinciplesSection";
import { ContactSection } from "./sections/ContactSection";
import { HomeAmbientBackground } from "./background/HomeAmbientBackground";
import { ServiceOrderProjectCard } from "../projects/components/ServiceOrderProjectCard";

const featuredProjects = [
  { id: "sistema-os", Card: ServiceOrderProjectCard },
  { id: "em-breve", Card: UpcomingProjectCard },
];

function UpcomingProjectCard() {
  return (
    <Card className="home-projects-placeholder">
      <h3>Em breve</h3>
      <p>O próximo projeto vai aparecer aqui.</p>
    </Card>
  );
}

function HeroSection() {
  return (
    <section className="site-hero home-hero home-logo-section" aria-labelledby="home-hero-title">
      <HomeLogoSlot pose="lp" />
      <div className="site-container home-hero-content">
        <div className="home-hero-top">
          <div className="home-hero-artwork" aria-hidden="true" />
          <p className="home-hero-identity site-eyebrow">
            LEONARDO PASSOS · DESENVOLVEDOR DE SOFTWARE
          </p>
        </div>
        <div className="home-hero-intro">
          <div className="home-hero-copy">
            <h1 id="home-hero-title">
              Por que isso ainda é feito desse jeito?
            </h1>
            <p className="home-hero-description">
              É essa pergunta que me leva a criar. Identifico processos que podem
              funcionar melhor e desenvolvo soluções de software com planejamento,
              arquitetura e atenção à experiência de uso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = featuredProjects.length - 1;

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="home-projects home-logo-section border-y border-border"
    >
      <HomeLogoSlot pose="symbol" />
      <div className="site-container home-projects-content home-section-body">
        <div className="home-projects-showcase">
          <div className="home-projects-heading">
            <p className="text-primary text-sm font-semibold site-eyebrow uppercase">
              Projetos
            </p>
            <h2 id="projetos-title" className="text-heading mt-4">
              Soluções que saíram do papel.
            </h2>
          </div>

          <div className="home-projects-slide">
            <div id="home-featured-slide" className="home-projects-slides">
              {featuredProjects.map(({ id, Card: FeaturedProject }, index) => (
                <div key={id} className="home-projects-panel" inert={index !== activeIndex}>
                  <FeaturedProject />
                </div>
              ))}
            </div>
            <div className="home-projects-controls">
              <div className="home-projects-pagination" role="group" aria-label="Navegação dos projetos em destaque">
                <Button
                  size="sm"
                  variant="tertiary"
                  className="home-projects-arrow home-projects-arrow--previous"
                  aria-label="Projeto anterior"
                  aria-controls="home-featured-slide"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
                >
                  <ArrowIcon />
                </Button>
                <div className="home-projects-dots" aria-hidden="true">
                  {featuredProjects.map(({ id }, index) => (
                    <span key={id} data-active={index === activeIndex} />
                  ))}
                </div>
                <span className="sr-only" role="status">
                  Projeto {activeIndex + 1} de {featuredProjects.length}
                </span>
                <Button
                  size="sm"
                  variant="tertiary"
                  className="home-projects-arrow"
                  aria-label="Próximo projeto"
                  aria-controls="home-featured-slide"
                  disabled={activeIndex === lastIndex}
                  onClick={() => setActiveIndex((index) => Math.min(lastIndex, index + 1))}
                >
                  <ArrowIcon />
                </Button>
              </div>
              <ActionLink to="/projetos/" variant="primary" size="sm" className="home-projects-link">
                Ver todos os projetos
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="home-logo-section border-y border-border px-4 py-16 sm:px-6 sm:py-20"
    >
      <HomeLogoSlot pose="lp" />
      <div className="home-section-body mx-auto grid site-container gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="text-primary text-sm font-semibold site-eyebrow uppercase">
            Sobre mim
          </p>
          <h2 id="sobre-title" className="text-heading mt-4">
            Curiosidade, tecnologia e soluções práticas.
          </h2>
        </div>
        <div className="text-foreground space-y-5 text-lg leading-8">
          <p>
            Minha relação com tecnologia começou cedo, ainda na infância,
            explorando computadores e tentando entender como as coisas
            funcionavam. Com o tempo, esse interesse se expandiu para programação,
            eletrônica, automação e projetos que combinam software e hardware.
          </p>
          <p>
            O que mais me atrai no desenvolvimento de software é a possibilidade
            de criar soluções personalizadas. Gosto especialmente de identificar
            problemas que poderiam ser resolvidos de maneira mais simples,
            eficiente ou inteligente com o uso da tecnologia.
          </p>
          <p>
            Procuro compreender o problema antes de escolher a solução. Para mim,
            programar não é apenas escrever código, mas conectar conhecimentos,
            avaliar possibilidades e transformar necessidades em ferramentas que
            realmente funcionem.
          </p>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);

    if (!sectionId) return;

    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView();
    });
  }, []);

  return (
    <PublicLayout
      headerContactHref="#contato"
      className="public-site--home"
      renderBackground={(theme) => <HomeAmbientBackground theme={theme} />}
    >
      <div className="home-page w-full">
        <HomeScrollLogo />
        <HeroSection />
        <ProjectsSection />
        <WorkingPrinciplesSection />
        <AboutSection />
        <ContactSection />
      </div>
    </PublicLayout>
  );
}

export { HomePage };
