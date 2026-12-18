import { useRef, useState } from "react";
import { Button } from "../../../components/ui/PortfolioUI";
import type { ProjectScreen } from "../data/serviceOrderProject";

export function ProjectScreenshot({ screen, eager = false }: {
  screen: ProjectScreen;
  eager?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const portrait = screen.height > screen.width;
  const visibleWidth = screen.width - (screen.cropRight ?? 0);

  return (
    <figure className="os-case-shot" data-portrait={portrait}>
      <button
        ref={triggerRef}
        type="button"
        className="os-case-shot-trigger"
        aria-label={`Ampliar imagem: ${screen.title}`}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <span className="os-case-shot-media">
          <img
            src={screen.image}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            style={{ width: `${(screen.width / visibleWidth) * 100}%` }}
          />
        </span>
        <span className="os-case-shot-zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />
          </svg>
        </span>
      </button>
      <dialog
        ref={dialogRef}
        className="os-case-image-dialog"
        aria-label={screen.title}
        onClose={() => {
          setZoomed(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="os-case-image-inner">
          <div className="os-case-image-header">
            <strong>{screen.title}</strong>
            <Button
              aria-label="Fechar imagem"
              variant="tertiary"
              size="sm"
              onClick={() => dialogRef.current?.close()}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </Button>
          </div>
          <div
            className="os-case-image-view"
            data-zoomed={zoomed}
            role="region"
            aria-label="Área da captura"
            tabIndex={zoomed ? 0 : undefined}
          >
            <img
              src={screen.image}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              loading="lazy"
              style={zoomed ? { width: Math.min(screen.width, 1200) } : undefined}
            />
          </div>
          <div className="os-case-image-actions">
            <Button variant="secondary" size="sm" onClick={() => setZoomed((current) => !current)}>
              {zoomed ? "Ajustar à janela" : "Ampliar detalhes"}
            </Button>
            <a className="site-text-link" href={screen.image} target="_blank" rel="noreferrer">
              Abrir imagem original <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </dialog>
      <figcaption>
        <strong>{screen.title}</strong>
        <p>{screen.description}</p>
      </figcaption>
    </figure>
  );
}
