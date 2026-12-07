// Adapted from React Bits Dark Veil (David Haz), retrieved 2026-12-01.
// Source: https://github.com/DavidHDev/react-bits/tree/main/src/ts-default/Backgrounds/DarkVeil
// License: MIT + Commons Clause; see react-bits.LICENSE in this directory.
// Portfolio changes: bounded resolution/30 fps, live reduced motion, scroll input and safe texture resize.

import { useEffect, useRef, type HTMLAttributes } from 'react';

import { createDarkVeilRenderer } from './darkVeilRenderer';
import type { DarkVeilRenderer, DarkVeilSettings } from './darkVeilRenderer';
import './DarkVeil.css';

export interface DarkVeilProps extends HTMLAttributes<HTMLDivElement>, Partial<DarkVeilSettings> {}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const DarkVeil = ({
  color = '#6b12ff',
  speed = 0.5,
  scale = 1,
  positionX = 0,
  driftX = 0,
  lightContrast = 1,
  rotation = 0,
  flow = 1,
  warp = 0,
  variation = 0,
  brightness = 1,
  sheen = 0,
  glow = 0.4,
  grain = 0.03,
  quality = 0.5,
  mouseInteraction = true,
  mouseStrength = 1,
  intro = true,
  fade = 0,
  opacity = 1,
  lightMode = false,
  paused = false,
  dpr,
  scrollProgress,
  className = '',
  ...rest
}: DarkVeilProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<DarkVeilRenderer | null>(null);
  const settings: DarkVeilSettings = {
    color: String(color),
    speed,
    scale: Math.max(0.1, scale),
    positionX,
    driftX,
    lightContrast: Math.max(0, lightContrast),
    rotation,
    flow: Math.max(0, flow),
    warp: Math.max(0, warp),
    variation,
    brightness: Math.max(0, brightness),
    sheen: Math.max(0, sheen),
    glow: Math.max(0, glow),
    grain: Math.max(0, grain),
    quality: clamp(quality, 0.25, 1),
    mouseInteraction,
    mouseStrength: Math.max(0, mouseStrength),
    intro,
    fade: clamp(fade, 0, 1),
    opacity: clamp(opacity, 0, 1),
    lightMode,
    paused,
    dpr,
    scrollProgress
  };
  const settingsRef = useRef(settings);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const renderer = createDarkVeilRenderer(container, canvas, settingsRef.current);
    rendererRef.current = renderer;
    return () => {
      renderer?.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    settingsRef.current = settings;
    rendererRef.current?.update(settings);
  });

  return (
    <div ref={containerRef} className={`dark-veil-container${className ? ` ${className}` : ''}`} {...rest}>
      <canvas ref={canvasRef} className="dark-veil-canvas" aria-hidden="true" />
    </div>
  );
};

export default DarkVeil;
