import { ActionLink, ArrowIcon, Card } from "../../../components/ui/PortfolioUI";

export type CatalogProject = {
  name: string;
  category: string;
  summary: string;
  preview: {
    image: string;
    alt: string;
    width: number;
    height: number;
    cropRight?: number;
  };
  technologies: readonly string[];
  caseStudyPath: string;
  demoUrl?: string;
};

export function ProjectCatalogCard({
  name,
  category,
  summary,
  preview,
  technologies,
  caseStudyPath,
  demoUrl,
}: CatalogProject) {
  const visibleWidth = preview.width - (preview.cropRight ?? 0);

  return (
    <Card className="projects-catalog-card">
      <div className="projects-catalog-preview">
        <div className="projects-catalog-preview-frame">
          <img
            src={preview.image}
            alt={preview.alt}
            width={preview.width}
            height={preview.height}
            loading="lazy"
            decoding="async"
            style={{ width: `${(preview.width / visibleWidth) * 100}%` }}
          />
        </div>
      </div>
      <div className="projects-catalog-content">
        <div className="projects-catalog-description">
          <p className="projects-catalog-category">{category}</p>
          <h2>{name}</h2>
          <p>{summary}</p>
        </div>
        <ul className="projects-catalog-technologies" aria-label="Tecnologias">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="projects-catalog-actions">
          {demoUrl && (
            <div className="projects-catalog-demo-slot">
              <ActionLink
                href={demoUrl}
                variant="primary"
                size="lg"
                className="projects-catalog-demo"
                aria-label={`Experimentar demo de ${name}`}
              >
                Experimentar demo
              </ActionLink>
            </div>
          )}
          <ActionLink
            to={caseStudyPath}
            variant="secondary"
            className="projects-catalog-case-study"
            aria-label={`Ver estudo de caso de ${name}`}
          >
            Ver estudo de caso
            <ArrowIcon />
          </ActionLink>
        </div>
      </div>
    </Card>
  );
}
