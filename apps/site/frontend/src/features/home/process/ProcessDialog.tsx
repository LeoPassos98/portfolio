import { useEffect, useLayoutEffect, useRef } from "react";
import { Button } from "../../../components/ui/PortfolioUI";
import {
  ProblemUnderstandingDetails,
  PlanningArchitectureDetails,
  AIAssistedDevelopmentDetails,
  ValidationEvolutionDetails,
} from "./ProcessPanels";
import { getProcessStep } from "./processSteps";
import type { ProcessStep } from "./processSteps";

export function ProcessDialog({
  selectedStep,
  onSelect,
  onClose,
}: {
  selectedStep: ProcessStep | null;
  onSelect: (step: ProcessStep) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!selectedStep) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [selectedStep]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedStep || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const body = dialog.querySelector<HTMLElement>(".home-process-details");
    if (body) body.scrollTop = 0;
    titleRef.current?.focus({ preventScroll: true });
  }, [selectedStep]);

  return (
    <dialog
      ref={dialogRef}
      id="home-process-dialog"
      className="home-process-dialog"
      aria-labelledby="home-process-dialog-title"
      aria-describedby={selectedStep?.summaryId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="home-process-dialog-header">
        <p className="site-eyebrow text-primary flex items-center gap-2 text-xs leading-none uppercase">
          <span className="text-neutral shrink-0 tracking-normal tabular-nums">
            {selectedStep?.number}
          </span>
          <span className="bg-border h-3 w-px shrink-0" aria-hidden="true" />
          <span>{selectedStep?.title}</span>
        </p>
        <Button
          variant="tertiary"
          className="home-process-close"
          aria-label="Fechar detalhes"
          title="Fechar detalhes"
          onClick={() => dialogRef.current?.close()}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </Button>
      </div>
      <div id="home-process-details" className="home-process-details">
        <h2
          ref={titleRef}
          id="home-process-dialog-title"
          className="text-heading mb-4"
          tabIndex={-1}
        >
          {selectedStep?.heading}
        </h2>
        {selectedStep?.number === "01" && (
          <ProblemUnderstandingDetails onContinue={() => onSelect(getProcessStep("02"))} />
        )}
        {selectedStep?.number === "02" && (
          <PlanningArchitectureDetails
            onBack={() => onSelect(getProcessStep("01"))}
            onContinue={() => onSelect(getProcessStep("03"))}
          />
        )}
        {selectedStep?.number === "03" && (
          <AIAssistedDevelopmentDetails
            onBack={() => onSelect(getProcessStep("02"))}
            onContinue={() => onSelect(getProcessStep("04"))}
          />
        )}
        {selectedStep?.number === "04" && (
          <ValidationEvolutionDetails onBack={() => onSelect(getProcessStep("03"))} />
        )}
      </div>
    </dialog>
  );
}
