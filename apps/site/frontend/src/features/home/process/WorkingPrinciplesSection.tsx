import { useState } from "react";
import { Card } from "../../../components/ui/PortfolioUI";
import { HomeLogoSlot } from "../motion/HomeScrollLogo";
import { ProcessDialog } from "./ProcessDialog";
import { getProcessStep } from "./processSteps";
import type { ProcessStep, ProcessStepNumber } from "./processSteps";

function ProcessStepHeading({ number, onOpen }: {
  number: ProcessStepNumber;
  onOpen: (step: ProcessStep) => void;
}) {
  const step = getProcessStep(number);
  return (
    <h3 className="text-heading mt-4">
      <button type="button" className="home-process-trigger" aria-haspopup="dialog"
        aria-controls="home-process-dialog" onClick={() => onOpen(step)}>
        {step.title}
      </button>
    </h3>
  );
}

export function WorkingPrinciplesSection() {
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);
  const openDetails = (step: ProcessStep) => setSelectedStep(step);
  return (
    <section
      aria-labelledby="working-principles-title"
      className="home-logo-section bg-surface px-4 py-16 sm:px-6 sm:py-20"
    >
      <HomeLogoSlot pose="code" />
      <div className="mx-auto site-container home-section-body">
        <div className="max-w-2xl">
          <p className="text-primary text-sm font-semibold site-eyebrow uppercase">
            Como construo
          </p>
          <h2 id="working-principles-title" className="text-heading mt-4">
            Como transformo ideias em soluções
          </h2>
          <p className="text-foreground mt-4 leading-7">
            Do planejamento à validação, combino organização, decisões técnicas e
            inteligência artificial para desenvolver soluções alinhadas às
            necessidades de cada projeto.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="home-process-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-neutral text-xs font-medium">01</p>
              <svg
                className="home-process-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 5 5" />
              </svg>
            </div>
            <ProcessStepHeading
              number="01"
              onOpen={openDetails}
            />
            <p className="text-foreground mt-3 text-sm leading-6">
              Analiso necessidades, objetivos e regras de negócio para definir o
              problema e o escopo da solução.
            </p>
          </Card>
          <Card className="home-process-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-neutral text-xs font-medium">02</p>
              <svg
                className="home-process-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M9 3v18M9 9h11M9 15h11" />
              </svg>
            </div>
            <ProcessStepHeading
              number="02"
              onOpen={openDetails}
            />
            <p className="text-foreground mt-3 text-sm leading-6">
              Organizo requisitos, planejo fluxos e defino a arquitetura,
              documentando as decisões que orientam o desenvolvimento.
            </p>
          </Card>
          <Card className="home-process-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-neutral text-xs font-medium">03</p>
              <svg
                className="home-process-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />
              </svg>
            </div>
            <ProcessStepHeading
              number="03"
              onOpen={openDetails}
            />
            <p className="text-foreground mt-3 text-sm leading-6">
              Utilizo IA como ferramenta de apoio à implementação, com contexto
              estruturado, instruções claras e revisão crítica dos resultados.
            </p>
          </Card>
          <Card className="home-process-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-neutral text-xs font-medium">04</p>
              <svg
                className="home-process-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 3 3 5-6" />
              </svg>
            </div>
            <ProcessStepHeading
              number="04"
              onOpen={openDetails}
            />
            <p className="text-foreground mt-3 text-sm leading-6">
              Verifico funcionalidades, segurança e experiência de uso por meio de
              testes e revisões, ajustando a solução conforme necessário.
            </p>
          </Card>
        </div>
        <ProcessDialog selectedStep={selectedStep} onSelect={setSelectedStep} onClose={() => setSelectedStep(null)} />
      </div>
    </section>
  );
}
