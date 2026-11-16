/// <reference types="vite/client" />
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import lpMarkup from "../../../assets/brand/motion/lp.svg?raw";
import symbolMarkup from "../../../assets/brand/motion/symbol.svg?raw";
import codeMarkup from "../../../assets/brand/motion/code.svg?raw";

const svgNamespace = "http://www.w3.org/2000/svg";
const numberPattern = /[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi;

export const poseSources = [
  { id: "lp", label: "LP", file: "lp.svg", markup: lpMarkup },
  { id: "symbol", label: "Símbolo", file: "symbol.svg", markup: symbolMarkup },
  { id: "code", label: "</>", file: "code.svg", markup: codeMarkup },
] as const;

export type LogoPose = (typeof poseSources)[number]["id"];

function parseSvg(markup: string) {
  const document = new DOMParser().parseFromString(markup, "image/svg+xml");
  if (document.querySelector("parsererror")) throw new Error("SVG inválido.");
  const root = document.documentElement;
  const viewBox = root.getAttribute("viewBox")?.match(numberPattern)?.map(Number);
  if (!viewBox || viewBox.length !== 4 || viewBox.some((n) => !Number.isFinite(n))) {
    throw new Error("Cada posição precisa de um viewBox válido.");
  }
  return { root, viewBox };
}

// All five pieces retain their size. Only the artboard centers are aligned.
function translatePath(data: string, x: number, y: number) {
  const raw = MorphSVGPlugin.stringToRawPath(data);
  for (const segment of raw) {
    for (let index = 0; index < segment.length; index += 2) {
      segment[index] += x;
      segment[index + 1] += y;
    }
  }
  return MorphSVGPlugin.rawPathToString(raw);
}

function translateGradient(matrix: string, x: number, y: number) {
  const values = matrix.match(numberPattern)?.map(Number);
  if (!matrix.startsWith("matrix(") || values?.length !== 6) {
    throw new Error("A transformação do gradiente precisa ser uma matriz SVG.");
  }
  values[4] += x;
  values[5] += y;
  return `matrix(${values.join(" ")})`;
}

// A page may render several logos. Gradient IDs and references must be local.
function scopeIds(root: Element, prefix: string) {
  for (const element of [root, ...root.querySelectorAll("*")]) {
    if (element.id) element.id = `${prefix}-${element.id}`;
    for (const attribute of [...element.attributes]) {
      let value = attribute.value.replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);
      if (attribute.localName === "href" && value.startsWith("#")) {
        value = `#${prefix}-${value.slice(1)}`;
      }
      if (value !== attribute.value) {
        element.setAttributeNS(attribute.namespaceURI, attribute.name, value);
      }
    }
  }
}

export function prepareLogo(stage: SVGSVGElement, idPrefix = "logo") {
  const documents = poseSources.map((source) => parseSvg(source.markup));
  const width = Math.max(...documents.map(({ viewBox }) => viewBox[2]));
  const height = Math.max(...documents.map(({ viewBox }) => viewBox[3]));

  const poses = documents.map(({ root, viewBox }, index) => {
    const x = (width - viewBox[2]) / 2 - viewBox[0];
    const y = (height - viewBox[3]) / 2 - viewBox[1];
    const paths = new Map<string, string>();
    const gradients = new Map<string, string>();
    for (const path of root.querySelectorAll("path")) {
      paths.set(path.id, translatePath(path.getAttribute("d") ?? "", x, y));
    }
    for (const gradient of root.querySelectorAll("linearGradient[gradientTransform]")) {
      gradients.set(gradient.id, translateGradient(gradient.getAttribute("gradientTransform")!, x, y));
    }
    return { ...poseSources[index], paths, gradients };
  });

  for (const pose of poses) {
    if (pose.paths.size !== 5 || pose.gradients.size !== 5 ||
      [...poses[0].paths.keys()].some((id) => !pose.paths.has(id)) ||
      [...poses[0].gradients.keys()].some((id) => !pose.gradients.has(id))) {
      throw new Error("As três posições precisam manter as mesmas cinco peças e gradientes.");
    }
  }

  const title = document.createElementNS(svgNamespace, "title");
  title.id = `${idPrefix}-preview-title`;
  title.textContent = "Transformação do logo LP em símbolo de código";
  const defs = documents[0].root.querySelector("defs");
  if (!defs) throw new Error("Os gradientes do logo não foram encontrados.");
  const localDefs = document.importNode(defs, true);
  scopeIds(localDefs, idPrefix);
  stage.replaceChildren(title, localDefs);
  stage.setAttribute("aria-labelledby", title.id);
  stage.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const pieces = [...documents[0].root.querySelectorAll("path")].map((source) => {
    const path = document.importNode(source, true) as SVGPathElement;
    scopeIds(path, idPrefix);
    stage.append(path);
    return { id: source.id, node: path };
  });
  const gradients = [...poses[0].gradients.keys()].map((id) => {
    const node = stage.querySelector<SVGLinearGradientElement>(`#${CSS.escape(`${idPrefix}-${id}`)}`);
    if (!node) throw new Error(`Gradiente ausente: ${id}`);
    return { id, node };
  });

  function reset(poseIndex = 0) {
    for (const piece of pieces) piece.node.setAttribute("d", poses[poseIndex].paths.get(piece.id)!);
    for (const gradient of gradients) {
      gradient.node.setAttribute("gradientTransform", poses[poseIndex].gradients.get(gradient.id)!);
    }
  }
  reset();
  return { poses, pieces, gradients, width, height, reset };
}

export function appendLogoPose(
  timeline: gsap.core.Timeline,
  logo: ReturnType<typeof prepareLogo>,
  poseIndex: number,
  { duration, position, ease = "none", morph = "linear" }: {
    duration: number;
    position: number;
    ease?: string;
    morph?: "linear" | "rotational";
  },
) {
  const pose = logo.poses[poseIndex];
  for (const piece of logo.pieces) {
    // The supplied SVGs preserve corner order; automatic remapping can fold pieces.
    timeline.to(piece.node, {
      morphSVG: { shape: pose.paths.get(piece.id)!, shapeIndex: 0, type: morph },
      duration,
      ease,
    }, position);
  }
  for (const gradient of logo.gradients) {
    timeline.to(gradient.node, {
      attr: { gradientTransform: pose.gradients.get(gradient.id)! },
      duration,
      ease,
    }, position);
  }
}
