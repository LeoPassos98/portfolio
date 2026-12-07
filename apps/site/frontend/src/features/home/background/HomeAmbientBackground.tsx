import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DarkVeil } from "../../../components/backgrounds/DarkVeil";
import type { DarkVeilProps } from "../../../components/backgrounds/DarkVeil";

gsap.registerPlugin(ScrollTrigger);

type VeilSettings = Pick<DarkVeilProps,
  "color" | "speed" | "scale" | "positionX" | "driftX" | "lightContrast" | "rotation" | "flow" | "warp" |
  "brightness" | "sheen" | "glow" | "grain" | "quality" | "mouseStrength" | "opacity"
>;

export function HomeAmbientBackground({ theme }: { theme: "light" | "dark" }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [settings, setSettings] = useState<VeilSettings | null>(null);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const style = getComputedStyle(layer);
    const number = (name: string, fallback: number) => {
      const value = Number.parseFloat(style.getPropertyValue(`--home-veil-${name}`));
      return Number.isFinite(value) ? value : fallback;
    };

    setSettings({
      color: style.getPropertyValue("--home-veil-color").trim(),
      speed: number("speed", 0.35),
      scale: number("scale", 1.25),
      positionX: number("position-x", 0) / 100,
      driftX: number("drift-x", 6) / 100,
      lightContrast: number("light-contrast", 2.2),
      rotation: number("rotation", -12),
      flow: number("flow", 0.8),
      warp: number("warp", 0.15),
      brightness: number("brightness", 0.55),
      sheen: number("sheen", 0.12),
      glow: number("glow", 0.22),
      grain: number("grain", 0.015),
      quality: number("quality", 0.4),
      mouseStrength: number("mouse-strength", 0.35),
      opacity: number("opacity", 0.55) * number("theme-strength", 1),
    });
  }, [theme]);

  useLayoutEffect(() => {
    const layerElement = layerRef.current;
    if (!layerElement) return;
    const layer = layerElement;
    const setting = (name: string, fallback: number) => {
      const value = Number.parseFloat(getComputedStyle(layer).getPropertyValue(name));
      return Number.isFinite(value) ? value : fallback;
    };
    const media = gsap.matchMedia(layer);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const smoothing = Math.max(0, setting("--home-veil-scroll-smoothing", 0.8));
      gsap.to(scrollProgress, {
        current: () => setting("--home-veil-scroll-strength", 0.7),
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: () => ScrollTrigger.maxScroll(window),
          scrub: smoothing > 0 ? smoothing : true,
          invalidateOnRefresh: true,
        },
      });
      return () => { scrollProgress.current = 0; };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={layerRef} className="home-ambient" aria-hidden="true">
      {settings && (
        <DarkVeil
          {...settings}
          lightMode={theme === "light"}
          mouseInteraction
          scrollProgress={scrollProgress}
          intro={false}
          dpr={1}
        />
      )}
    </div>
  );
}
