import { useEffect } from "react";
import { PublicLayout } from "../../components/layout/PublicLayout";
import { HomeLogoSlot, HomeScrollLogo } from "./motion/HomeScrollLogo";
import { WorkingPrinciplesSection } from "./process/WorkingPrinciplesSection";
import { ContactSection } from "./sections/ContactSection";
import { HomeAmbientBackground } from "./background/HomeAmbientBackground";
import { ServiceOrderProjectCard } from "../projects/components/ServiceOrderProjectCard";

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

          <ServiceOrderProjectCard />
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
