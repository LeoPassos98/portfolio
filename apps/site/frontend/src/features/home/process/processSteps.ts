export const processSteps = [
  {
    number: "01",
    title: "Entendimento do problema",
    heading: "Entender antes de desenvolver.",
    summaryId: "requirements-details-summary",
  },
  {
    number: "02",
    title: "Planejamento e arquitetura",
    heading: "Planejar para construir com clareza.",
    summaryId: "planning-details-summary",
  },
  {
    number: "03",
    title: "Desenvolvimento com apoio de IA",
    heading: "Implementar com contexto e revisão.",
    summaryId: "development-details-summary",
  },
  {
    number: "04",
    title: "Validação e evolução",
    heading: "Verificar antes de evoluir.",
    summaryId: "validation-details-summary",
  },
] as const;

export type ProcessStep = (typeof processSteps)[number];
export type ProcessStepNumber = ProcessStep["number"];

export function getProcessStep(number: ProcessStepNumber): ProcessStep {
  return processSteps.find((step) => step.number === number)!;
}
