import { useId, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { appendLogoPose, prepareLogo } from "../lib/logoMotion";
import type { LogoPose } from "../lib/logoMotion";

gsap.registerPlugin(MorphSVGPlugin, ScrollTrigger);

const MIN_LOGO_OPACITY = 0.1;
const SNAP_VIEWPORT_RATIO = 0.2;

export function HomeLogoSlot({ pose }: { pose: LogoPose }) {
  return (
    <div className="site-container home-section-logo-slot" aria-hidden="true" data-logo-pose={pose} />
  );
}

export function HomeScrollLogo() {
  const layerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const instanceId = useId();

  useLayoutEffect(() => {
    const layerElement = layerRef.current;
    const svgElement = svgRef.current;
    const homeElement = layerElement?.closest<HTMLElement>(".home-page");
    if (!svgElement || !layerElement || !homeElement) return;
    const layer = layerElement;
    const svg = svgElement;
    const home = homeElement;

    const prefix = `home-logo-${instanceId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const logo = prepareLogo(svg, prefix);
    const stops = [...home.querySelectorAll<HTMLElement>(".home-section-logo-slot")].map((slot) => ({
      section: slot.closest("section")!,
      pose: logo.poses.findIndex(({ id }) => id === slot.dataset.logoPose),
    }));
    if (stops.length < 2 || stops.some(({ pose }) => pose < 0)) {
      return () => svg.replaceChildren();
    }
    const contact = home.querySelector<HTMLElement>("#contato");
    const sections = [...home.querySelectorAll<HTMLElement>(":scope > section")];

    const media = gsap.matchMedia();
    media.add({
      animate: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      const reducedMotion = Boolean(context.conditions?.reduce);
      logo.reset(stops[0].pose);
      const timeline = reducedMotion ? null : gsap.timeline({ paused: true });

      if (timeline) {
        for (let index = 1; index < stops.length; index++) {
          const source = logo.poses[stops[index - 1].pose].id;
          const target = logo.poses[stops[index].pose].id;
          const sequence = source === "code" && target === "lp" ? [1, 0] : [stops[index].pose];
          sequence.forEach((pose, step) => {
            appendLogoPose(timeline, logo, pose, {
              duration: 1 / sequence.length,
              position: index - 1 + step / sequence.length,
            });
          });
        }
      }

      let positions: number[] = [];
      let fadeStart = Infinity;
      let fadeEnd = Infinity;
      let previousPose = -1;
      let heroPlacement = { scale: 1, x: 0, y: 0, opacity: 1 };

      function scrollTarget(section: Element) {
        const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
      }

      function measureStops() {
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
        positions = stops.map(({ section }) => scrollTarget(section));
        const hero = stops[0].section;
        const heroContent = hero.querySelector<HTMLElement>(".home-hero-content");
        if (heroContent) {
          // Measure the compact destination without the previous scroll transform.
          svg.style.removeProperty("transform");
          const compact = svg.getBoundingClientRect();
          const content = heroContent.getBoundingClientRect();
          const contentStyle = getComputedStyle(heroContent);
          const heroStyle = getComputedStyle(hero);
          const heroBounds = hero.getBoundingClientRect();
          const heroTop = heroBounds.top + window.scrollY - positions[0];
          const paddingLeft = parseFloat(contentStyle.paddingLeft) || 0;
          const paddingRight = parseFloat(contentStyle.paddingRight) || 0;
          const paddingTop = parseFloat(heroStyle.paddingTop) || 0;
          const paddingBottom = parseFloat(heroStyle.paddingBottom) || 0;
          const width = Math.max(1, content.width - paddingLeft - paddingRight);
          const height = Math.max(1, Math.min(heroBounds.height, innerHeight - heroTop));
          const scale = Math.min(
            width / Math.max(1, compact.width),
            Math.max(1, height - paddingTop - paddingBottom) / Math.max(1, compact.height),
          );
          heroPlacement = {
            scale,
            x: content.left + paddingLeft + (width - compact.width * scale) / 2 - compact.left,
            y: heroTop + (height - compact.height * scale) / 2 - compact.top,
            opacity: parseFloat(getComputedStyle(home).getPropertyValue("--home-hero-logo-opacity")) || 0.2,
          };
        }
        if (contact) {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
          fadeStart = Math.max(positions.at(-1)!, contact.getBoundingClientRect().top + window.scrollY - innerHeight);
          fadeEnd = Math.max(fadeStart, Math.min(maxScroll, scrollTarget(contact)));
        }
      }

      function renderScroll() {
        const scroll = window.scrollY;
        let segment = 0;
        while (segment < stops.length - 2 && scroll >= positions[segment + 1]) segment++;
        const distance = Math.max(1, positions[segment + 1] - positions[segment]);
        const fraction = Math.min(1, Math.max(0, (scroll - positions[segment]) / distance));
        const phase = segment + fraction;

        if (reducedMotion) {
          const pose = stops[Math.round(phase)].pose;
          if (pose !== previousPose) logo.reset(pose);
          previousPose = pose;
        } else {
          // Each reserved band is an exact stop, regardless of section height.
          timeline?.time(phase, true);
        }

        const heroProgress = reducedMotion ? Number(phase >= 0.5) : Math.min(1, phase);
        const heroDeparture = heroProgress * heroProgress * (3 - 2 * heroProgress);
        const heroPresence = 1 - heroDeparture;
        const scale = 1 + (heroPlacement.scale - 1) * heroPresence;
        svg.style.transform = `translate(${heroPlacement.x * heroPresence}px, ${heroPlacement.y * heroPresence}px) scale(${scale})`;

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
        layer.style.opacity = String(opacity);
        layer.style.visibility = opacity > 0 ? "visible" : "hidden";
      }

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

      measureStops();
      // Use one snapping controller; CSS proximity remains the fallback.
      if (!reducedMotion) home.setAttribute("data-scroll-magnet", "true");
      const trigger = ScrollTrigger.create({
        trigger: home,
        start: 0,
        end: () => Math.max(1, document.documentElement.scrollHeight - innerHeight),
        snap: reducedMotion ? undefined : {
          snapTo: snapToSection,
          delay: 0.1,
          duration: 0.28,
          ease: "power1.inOut",
          directional: false,
          inertia: false,
        },
        onUpdate: renderScroll,
        onRefresh: () => { measureStops(); renderScroll(); },
      });
      renderScroll();

      const dialogObserver = new MutationObserver(() => {
        if (document.querySelector("dialog[open]")) {
          const snapTween = trigger.getTween(true);
          if (snapTween) snapTween.kill();
        }
      });
      if (!reducedMotion) {
        dialogObserver.observe(home, { subtree: true, attributes: true, attributeFilter: ["open"] });
      }
      return () => {
        dialogObserver.disconnect();
        home.removeAttribute("data-scroll-magnet");
      };
    });

    // Font loading, content changes and mobile resizing can move the stops.
    let refreshFrame = 0;
    const observer = new ResizeObserver(() => {
      if (!refreshFrame) refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh();
      });
    });
    observer.observe(home);
    home.querySelectorAll(".home-projects-heading, .home-featured-project").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(refreshFrame);
      media.revert();
      home.style.removeProperty("--home-following-content-inset");
      home.style.removeProperty("--home-section-content-start");
      svg.replaceChildren();
      svg.style.removeProperty("transform");
      layer.style.removeProperty("opacity");
      layer.style.removeProperty("visibility");
    };
  }, [instanceId]);

  return (
    <div ref={layerRef} className="home-scroll-logo" aria-hidden="true">
      <div className="site-container">
        <svg ref={svgRef} className="home-section-logo" focusable="false" />
      </div>
    </div>
  );
}
