import { needsDarkForeground, relativeLuminance } from "../../utils/color";

type Foregrounds = { rest: string | null; hover: string | null };
type Pixel = [number, number, number, number];
const contexts = new WeakMap<Document, CanvasRenderingContext2D | null>();

// The existing color parser is fast for opaque computed RGB/sRGB/OKLCH. Do not
// let an alpha-bearing color silently be interpreted as opaque.
function opaqueLuminance(color: string) {
  if (/^rgba\(/i.test(color) || /\//.test(color) || color === "transparent") return null;
  return relativeLuminance(color);
}

function contextFor(document: Document) {
  if (!contexts.has(document)) {
    let context: CanvasRenderingContext2D | null = null;
    try {
      if (document.defaultView?.CSS?.supports("color", "red")) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        context = canvas.getContext("2d", { willReadFrequently: true });
      }
    } catch {
      // SSR, test DOMs, or browsers without usable canvas retain the CSS fallback.
    }
    contexts.set(document, context);
  }
  return contexts.get(document) ?? null;
}

function toPixel(document: Document, color: string): Pixel | null {
  try {
    if (!document.defaultView?.CSS?.supports("color", color)) return null;
    const context = contextFor(document);
    if (!context) return null;
    context.clearRect(0, 0, 1, 1);
    // Some canvas implementations silently retain their old paint if a CSS
    // color syntax is not supported. Two sentinels distinguish a valid value
    // equal to the first sentinel from a failed assignment.
    context.fillStyle = "#010203";
    context.fillStyle = color;
    if (context.fillStyle === "#010203") {
      context.fillStyle = "#040506";
      context.fillStyle = color;
      if (context.fillStyle === "#040506") return null;
    }
    context.fillRect(0, 0, 1, 1);
    const { data } = context.getImageData(0, 0, 1, 1);
    return [data[0], data[1], data[2], data[3] / 255];
  } catch {
    return null;
  }
}

function isSimplePaint(style: CSSStyleDeclaration) {
  return (
    (!style.backgroundImage || style.backgroundImage === "none") &&
    (!style.mixBlendMode || style.mixBlendMode === "normal") &&
    (!style.filter || style.filter === "none") &&
    (!style.backdropFilter || style.backdropFilter === "none")
  );
}

// Source-over composite in displayed sRGB. Stop at the first opaque ancestor:
// a gradient, image, blend mode or unresolved canvas is not a known backdrop.
function composite(front: Pixel, back: Pixel): Pixel {
  const alpha = front[3] + back[3] * (1 - front[3]);
  if (alpha === 0) return [0, 0, 0, 0];
  const channel = (i: number) => (front[i] * front[3] + back[i] * back[3] * (1 - front[3])) / alpha;
  return [channel(0), channel(1), channel(2), alpha];
}

function luminanceOnBackdrop(element: HTMLElement, color: string): number | null {
  const opaque = opaqueLuminance(color);
  if (opaque !== null) return opaque;
  let pixel = toPixel(element.ownerDocument, color);
  if (!pixel) return null;
  const view = element.ownerDocument.defaultView;
  for (let parent = element.parentElement; pixel[3] < 1 && parent; parent = parent.parentElement) {
    const style = view?.getComputedStyle(parent);
    if (!style || !isSimplePaint(style) || (style.opacity && Number(style.opacity) !== 1))
      return null;
    const backdrop = toPixel(element.ownerDocument, style.backgroundColor);
    if (!backdrop) return null;
    pixel = composite(pixel, backdrop);
  }
  if (pixel[3] < 1) return null;
  return relativeLuminance(`rgb(${pixel[0]} ${pixel[1]} ${pixel[2]})`);
}

function choose(element: HTMLElement, color: string) {
  const luminance = luminanceOnBackdrop(element, color);
  return luminance === null ? null : needsDarkForeground(luminance) ? "#000000" : "#ffffff";
}

export function resolveAutoForegrounds(element: HTMLElement): Foregrounds {
  const view = element.ownerDocument.defaultView;
  if (!view) return { rest: null, hover: null };
  const computed = view.getComputedStyle(element);
  if (
    !isSimplePaint(computed) ||
    (computed.opacity &&
      Number(computed.opacity) !== 1 &&
      !element.matches(":disabled, [data-disabled], [aria-disabled=true]"))
  )
    return { rest: null, hover: null };
  // Explicit inline background wins both ordinary CSS interaction selectors,
  // so it needs one sample and no temporary DOM insertion.
  if (element.style.backgroundColor) {
    const foreground = choose(element, computed.backgroundColor);
    return { rest: foreground, hover: foreground };
  }

  const hovered = element.matches(":hover, :active");
  const restingForeground = hovered ? null : choose(element, computed.backgroundColor);
  // Resolve color-mix tokens via the browser; one probe per adaptive button, and
  // only one computed probe read unless already hovered during a prop change.
  const probe = element.ownerDocument.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
  element.appendChild(probe);
  try {
    let rest = restingForeground;
    if (hovered) {
      probe.style.backgroundColor = "var(--kx-btn-accent)";
      rest = choose(element, view.getComputedStyle(probe).backgroundColor);
    }
    probe.style.backgroundColor = "var(--kx-btn-hover)";
    return { rest, hover: choose(element, view.getComputedStyle(probe).backgroundColor) };
  } finally {
    probe.remove();
  }
}
