import type { ProjectScreen } from "../data/serviceOrderProject";

export function ProjectScreenshot({ screen }: { screen: ProjectScreen }) {
  const portrait = screen.height > screen.width;

  return (
    <a
      href={screen.image}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ampliar imagem: ${screen.title} (nova aba)`}
      className="group block overflow-hidden rounded-2xl border border-border bg-background hover:border-primary focus-visible:outline-offset-[-4px]"
    >
      <figure
        className={
          portrait
            ? "grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:p-6"
            : undefined
        }
      >
        <img
          src={screen.image}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
        <figcaption className={portrait ? "min-w-0" : "p-5"}>
          <p className="text-heading font-semibold">{screen.title}</p>
          <p className="text-foreground mt-2 text-sm leading-6">
            {screen.description}
          </p>
          <span className="text-primary mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold group-hover:underline">
            Ampliar imagem
            <span aria-hidden="true">↗</span>
          </span>
        </figcaption>
      </figure>
    </a>
  );
}
