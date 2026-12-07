import { useId, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { appendLogoPose, prepareLogo } from "../../../shared/lib/logoMotion";
import type { LogoPose } from "../../../shared/lib/logoMotion";

import { measureHomeSections } from "./homeSectionLayout";
import type { HomeSectionMeasurements } from "./homeSectionLayout";
import { getLogoScrollState } from "./logoScrollState";
import { createSectionSnap, observeSnapDialogs } from "./sectionSnap";

gsap.registerPlugin(MorphSVGPlugin, ScrollTrigger);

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

      let measurements: HomeSectionMeasurements;
      let previousPose = -1;

      function measureStops() {
        measurements = measureHomeSections(home, svg, stops, contact);
      }

      function renderScroll() {
        const { phase, transform, opacity } = getLogoScrollState(window.scrollY, measurements, reducedMotion);
        if (reducedMotion) {
          const pose = stops[Math.round(phase)].pose;
          if (pose !== previousPose) logo.reset(pose);
          previousPose = pose;
        } else {
          timeline?.time(phase, true);
        }
        svg.style.transform = transform;
        layer.style.opacity = String(opacity);
        layer.style.visibility = opacity > 0 ? "visible" : "hidden";
      }

      measureStops();
      // Use one snapping controller; CSS proximity remains the fallback.
      if (!reducedMotion) home.setAttribute("data-scroll-magnet", "true");
      const trigger = ScrollTrigger.create({
        trigger: home,
        start: 0,
        end: () => Math.max(1, document.documentElement.scrollHeight - innerHeight),
        snap: reducedMotion ? undefined : createSectionSnap(sections),
        onUpdate: renderScroll,
        onRefresh: () => { measureStops(); renderScroll(); },
      });
      renderScroll();

      const stopObservingDialogs = reducedMotion ? () => {} : observeSnapDialogs(home, trigger);
      return () => {
        stopObservingDialogs();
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
    home.querySelectorAll(".home-hero-artwork, .home-projects-heading, .home-featured-project").forEach((element) => {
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
