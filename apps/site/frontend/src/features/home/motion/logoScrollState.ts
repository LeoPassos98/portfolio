import type { HomeSectionMeasurements } from "./homeSectionLayout";

export const MIN_LOGO_OPACITY = 0.1;

// Pure interpolation; DOM measurements and SVG mutation belong to the controller.
export function getLogoScrollState(
  scroll: number,
  measurements: HomeSectionMeasurements,
  reducedMotion: boolean,
) {
  const { positions, heroPlacement, fadeStart, fadeEnd } = measurements;
  let segment = 0;
  while (segment < positions.length - 2 && scroll >= positions[segment + 1]) segment++;
  const distance = Math.max(1, positions[segment + 1] - positions[segment]);
  const fraction = Math.min(1, Math.max(0, (scroll - positions[segment]) / distance));
  const phase = segment + fraction;

  const heroProgress = reducedMotion ? Number(phase >= 0.5) : Math.min(1, phase);
  const heroDeparture = heroProgress * heroProgress * (3 - 2 * heroProgress);
  const heroPresence = 1 - heroDeparture;
  const scale = 1 + (heroPlacement.scale - 1) * heroPresence;
  const transform = `translate(${heroPlacement.x * heroPresence}px, ${heroPlacement.y * heroPresence}px) scale(${scale})`;

  const nearestStop = Math.min(...positions.map((position) => Math.abs(scroll - position)));
  const departure = Math.min(1, nearestStop / (distance / 2));
  // Spread the fade across the full interval, with gentle turns at both ends.
  const alignment = (1 + Math.cos(Math.PI * departure)) / 2;
  const alignmentOpacity = reducedMotion
    ? 1
    : MIN_LOGO_OPACITY + (1 - MIN_LOGO_OPACITY) * alignment;
  const endingProgress = fadeEnd > fadeStart
    ? Math.min(1, Math.max(0, (scroll - fadeStart) / (fadeEnd - fadeStart)))
    : 0;
  const endingOpacity = 1 - endingProgress * endingProgress * (3 - 2 * endingProgress);
  const backgroundOpacity = 1 + (heroPlacement.opacity - 1) * heroPresence;
  const opacity = Math.max(MIN_LOGO_OPACITY, alignmentOpacity * backgroundOpacity) * endingOpacity;
  return { phase, transform, opacity };
}
