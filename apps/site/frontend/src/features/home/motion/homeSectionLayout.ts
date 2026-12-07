export type HomeLogoStop = { section: HTMLElement; pose: number };

export type HomeSectionMeasurements = {
  positions: number[];
  heroPlacement: { scale: number; x: number; y: number; opacity: number };
  fadeStart: number;
  fadeEnd: number;
};

export function scrollTarget(section: Element) {
  const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  return Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
}

export function measureHomeSections(
  home: HTMLElement,
  svg: SVGSVGElement,
  stops: readonly HomeLogoStop[],
  contact: HTMLElement | null,
): HomeSectionMeasurements {
  let heroPlacement = { scale: 1, x: 0, y: 0, opacity: 1 };
  let fadeStart = Infinity;
  let fadeEnd = Infinity;
  const projects = home.querySelector<HTMLElement>(".home-projects");
  const heading = projects?.querySelector<HTMLElement>(".home-projects-heading");
  const body = projects?.querySelector<HTMLElement>(".home-section-body");
  if (projects && heading && body) {
    // Match the reference heading without changing the Projects composition.
    const headingTop = heading.getBoundingClientRect().top;
    const contentInset = Math.max(0, headingTop - body.getBoundingClientRect().top);
    const contentStart = Math.max(0, headingTop - projects.getBoundingClientRect().top);
    home.style.setProperty("--home-following-content-inset", `${contentInset}px`);
    home.style.setProperty("--home-section-content-start", `${contentStart}px`);
  }
  const positions = stops.map(({ section }) => scrollTarget(section));
  const hero = stops[0].section;
  const heroArtwork = hero.querySelector<HTMLElement>(".home-hero-artwork");
  if (heroArtwork) {
    // Measure the compact destination without the previous scroll transform.
    svg.style.removeProperty("transform");
    const compact = svg.getBoundingClientRect();
    const artwork = heroArtwork.getBoundingClientRect();
    const artworkTop = artwork.top + window.scrollY - positions[0];
    const homeStyle = getComputedStyle(home);
    const heroScale = parseFloat(homeStyle.getPropertyValue("--home-hero-logo-scale")) || 1;
    const scale = Math.min(
      artwork.width / Math.max(1, compact.width),
      artwork.height / Math.max(1, compact.height),
    ) * heroScale;
    heroPlacement = {
      scale,
      x: artwork.left + (artwork.width - compact.width * scale) / 2 - compact.left,
      y: artworkTop + (artwork.height - compact.height * scale) / 2 - compact.top,
      opacity: parseFloat(homeStyle.getPropertyValue("--home-hero-logo-opacity")) || 1,
    };
  }
  if (contact) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    fadeStart = Math.max(positions.at(-1)!, contact.getBoundingClientRect().top + window.scrollY - innerHeight);
    fadeEnd = Math.max(fadeStart, Math.min(maxScroll, scrollTarget(contact)));
  }
  return { positions, heroPlacement, fadeStart, fadeEnd };
}
