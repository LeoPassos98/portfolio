import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollTarget } from "./homeSectionLayout";

export const SNAP_VIEWPORT_RATIO = 0.2;

// The policy is separate, but the logo controller remains the sole scroll owner.
export function createSectionSnap(sections: HTMLElement[]): ScrollTrigger.SnapVars {
  function snapToSection(progress: number, trigger?: ScrollTrigger) {
    if (document.querySelector("dialog[open]")) return progress;
    // Read live section positions: content alignment can change after a refresh.
    const scroll = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const snapPositions = sections.map((section) => Math.min(maxScroll, scrollTarget(section)));
    snapPositions.push(maxScroll);
    const nearest = snapPositions.reduce((closest, position) => (
      Math.abs(position - scroll) < Math.abs(closest - scroll) ? position : closest
    ));
    const distance = Math.abs(nearest - scroll);
    const radius = innerHeight * SNAP_VIEWPORT_RATIO;
    if (distance <= 1 || distance > radius) return progress;

    const start = trigger?.start ?? 0;
    const end = trigger?.end ?? maxScroll;
    return Math.min(1, Math.max(0, (nearest - start) / Math.max(1, end - start)));
  }
  return {
    snapTo: snapToSection,
    delay: 0.1,
    duration: 0.28,
    ease: "power1.inOut",
    directional: false,
    inertia: false,
  };
}

export function observeSnapDialogs(home: HTMLElement, trigger: ScrollTrigger) {
  const observer = new MutationObserver(() => {
    if (document.querySelector("dialog[open]")) {
      const tween = trigger.getTween(true);
      if (tween) tween.kill();
    }
  });
  observer.observe(home, { subtree: true, attributes: true, attributeFilter: ["open"] });
  return () => observer.disconnect();
}
