import "@fontsource-variable/ibm-plex-sans/wght.css";
import "./editor.css";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { appendLogoPose, prepareLogo } from "../../src/features/public/lib/logoMotion";

gsap.registerPlugin(MorphSVGPlugin);

type Settings = {
  duration: number;
  speed: number;
  ease: "none" | "power2.inOut";
  morph: "linear" | "rotational";
  background: "dark" | "light";
};

const defaults: Settings = {
  duration: 6,
  speed: 1,
  ease: "power2.inOut",
  morph: "linear",
  background: "dark",
};
const storageKey = "portfolio-logo-motion-editor-v1";
const speeds = [0.25, 0.5, 1, 1.5, 2];
const formatTime = (time: number, digits = 2) =>
  `${time.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits })} s`;

function element<T extends Element>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Controle ausente: ${selector}`);
  return node;
}

function readSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (!saved || typeof saved !== "object") return { ...defaults };
    return {
      duration: Number.isFinite(saved.duration) && saved.duration >= 1 && saved.duration <= 20
        ? saved.duration : defaults.duration,
      speed: speeds.includes(saved.speed) ? saved.speed : defaults.speed,
      ease: saved.ease === "none" ? "none" : defaults.ease,
      morph: saved.morph === "rotational" ? "rotational" : defaults.morph,
      background: saved.background === "light" ? "light" : defaults.background,
    };
  } catch {
    return { ...defaults };
  }
}

function startEditor() {
  const settings = readSettings();
  const logo = prepareLogo(element<SVGSVGElement>("#logo-stage"));
  const controls = {
    play: element<HTMLButtonElement>("#play"),
    reverse: element<HTMLButtonElement>("#reverse"),
    reset: element<HTMLButtonElement>("#reset"),
    slider: element<HTMLInputElement>("#timeline"),
    time: element<HTMLOutputElement>("#time-display"),
    duration: element<HTMLInputElement>("#duration"),
    durationValue: element<HTMLOutputElement>("#duration-value"),
    speed: element<HTMLSelectElement>("#speed"),
    ease: element<HTMLSelectElement>("#ease"),
    morph: element<HTMLSelectElement>("#morph"),
    background: element<HTMLSelectElement>("#background"),
    canvas: element<HTMLElement>("#preview-canvas"),
    status: element<HTMLElement>("#editor-status"),
    currentPose: element<HTMLElement>("#current-pose"),
  };
  const poseButtons = [...document.querySelectorAll<HTMLButtonElement>("[data-pose]")];
  const listeners = new AbortController();
  let timeline: gsap.core.Timeline | null = null;

  function saveSettings() {
    try { localStorage.setItem(storageKey, JSON.stringify(settings)); } catch {
      // Playback remains available when storage is disabled.
    }
  }

  function syncPlayback() {
    if (!timeline) return;
    const progress = timeline.progress();
    const playing = !timeline.paused();
    controls.slider.value = String(progress * 100);
    controls.time.value = `${formatTime(progress * settings.duration)} / ${formatTime(settings.duration)}`;
    controls.slider.setAttribute("aria-valuetext", controls.time.value);
    element("#play-icon").toggleAttribute("hidden", playing);
    element("#pause-icon").toggleAttribute("hidden", !playing);
    element("#play-label").textContent = playing ? "Pausar" : "Reproduzir";
    controls.reverse.setAttribute("aria-pressed", String(playing && timeline.reversed()));

    const exactPose = [0, 0.5, 1].findIndex((point) => Math.abs(point - progress) < 0.001);
    controls.currentPose.textContent = exactPose >= 0
      ? logo.poses[exactPose].label
      : progress < 0.5 ? "LP → Símbolo" : "Símbolo → </>";
    for (const [index, button] of poseButtons.entries()) {
      if (index === exactPose) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
  }

  function stopPlayback() {
    timeline?.pause();
    syncPlayback();
  }

  function rebuildTimeline() {
    // Rebuild durations instead of rescaling the timeline's playback speed.
    const progress = timeline?.progress() ?? 0;
    const playing = timeline ? !timeline.paused() : false;
    const reversed = timeline?.reversed() ?? false;
    timeline?.kill();
    logo.reset();
    const next = gsap.timeline({ paused: true, onUpdate: syncPlayback,
      onComplete: stopPlayback, onReverseComplete: stopPlayback });
    const segmentDuration = settings.duration / 2;

    for (let index = 1; index < logo.poses.length; index++) {
      appendLogoPose(next, logo, index, {
        duration: segmentDuration,
        position: (index - 1) * segmentDuration,
        ease: settings.ease,
        morph: settings.morph,
      });
    }
    timeline = next;
    timeline.progress(progress, true).timeScale(settings.speed).reversed(reversed).paused(!playing);
    syncPlayback();
  }

  function syncSettings() {
    controls.duration.value = String(settings.duration);
    controls.durationValue.value = formatTime(settings.duration, 1);
    controls.duration.setAttribute("aria-valuetext", controls.durationValue.value);
    controls.speed.value = String(settings.speed);
    controls.ease.value = settings.ease;
    controls.morph.value = settings.morph;
    controls.background.value = settings.background;
    controls.canvas.dataset.background = settings.background;
  }

  function seek(progress: number) {
    timeline?.pause().progress(progress, true);
    syncPlayback();
  }

  controls.play.addEventListener("click", () => {
    if (!timeline) return;
    if (!timeline.paused()) stopPlayback();
    else {
      if (timeline.progress() >= 1) timeline.progress(0, true);
      timeline.play();
      syncPlayback();
    }
  }, { signal: listeners.signal });
  controls.reverse.addEventListener("click", () => {
    if (!timeline) return;
    if (!timeline.paused() && timeline.reversed()) stopPlayback();
    else {
      if (timeline.progress() <= 0) timeline.progress(1, true);
      timeline.reverse();
      syncPlayback();
    }
  }, { signal: listeners.signal });
  controls.reset.addEventListener("click", () => seek(0), { signal: listeners.signal });
  controls.slider.addEventListener("input", () => seek(Number(controls.slider.value) / 100), { signal: listeners.signal });
  for (const [index, button] of poseButtons.entries()) {
    button.addEventListener("click", () => seek(index / 2), { signal: listeners.signal });
  }

  controls.duration.addEventListener("input", () => {
    settings.duration = Number(controls.duration.value);
    rebuildTimeline(); syncSettings(); saveSettings();
  }, { signal: listeners.signal });
  controls.speed.addEventListener("change", () => {
    settings.speed = Number(controls.speed.value);
    timeline?.timeScale(settings.speed);
    saveSettings();
  }, { signal: listeners.signal });
  for (const key of ["ease", "morph"] as const) {
    controls[key].addEventListener("change", () => {
      if (key === "ease") settings.ease = controls.ease.value as Settings["ease"];
      else settings.morph = controls.morph.value as Settings["morph"];
      rebuildTimeline(); saveSettings();
    }, { signal: listeners.signal });
  }
  controls.background.addEventListener("change", () => {
    settings.background = controls.background.value as Settings["background"];
    syncSettings(); saveSettings();
  }, { signal: listeners.signal });
  element("#defaults").addEventListener("click", () => {
    seek(0);
    Object.assign(settings, defaults);
    rebuildTimeline(); syncSettings(); saveSettings();
    controls.status.textContent = "Ajustes padrão restaurados.";
  }, { signal: listeners.signal });
  element("#export").addEventListener("click", () => {
    const data = {
      version: 1,
      ...settings,
      canvas: { width: logo.width, height: logo.height },
      shapeIndex: 0,
      poses: logo.poses.map(({ file, label }, index) => ({ file, label, progress: index / 2 })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "logo-motion-settings.json";
    document.body.append(link);
    link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    controls.status.textContent = "Ajustes exportados em JSON.";
  }, { signal: listeners.signal });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopPlayback();
  }, { signal: listeners.signal });

  syncSettings(); rebuildTimeline();
  element<HTMLFieldSetElement>("#transport").disabled = false;
  element<HTMLFieldSetElement>("#settings").disabled = false;
  for (const button of poseButtons) button.disabled = false;
  controls.status.textContent = "Prévia pronta. A reprodução começa quando você escolher.";
  import.meta.hot?.dispose(() => { timeline?.kill(); listeners.abort(); });
}

try {
  startEditor();
} catch (error) {
  element("#editor-status").textContent = error instanceof Error ? error.message : "Não foi possível abrir a prévia.";
}
