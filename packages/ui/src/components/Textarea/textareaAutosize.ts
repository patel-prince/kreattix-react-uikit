export interface TextareaAutoSizeConfig {
  minRows?: number;
  maxRows?: number;
}

function positiveRows(value: number | undefined, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) && value >= 1
    ? Math.floor(value)
    : fallback;
}

export function resolveAutoSizeRows(config: boolean | TextareaAutoSizeConfig, rows = 3) {
  const options = typeof config === "object" && config !== null ? config : {};
  const minRows = positiveRows(options.minRows, positiveRows(rows, 3));
  const maxRows = Math.max(minRows, positiveRows(options.maxRows, Infinity));
  return { minRows, maxRows };
}

const heightProperty = "--kx-textarea-auto-height";

export function clearAutoSize(element: HTMLTextAreaElement) {
  element.style.removeProperty(heightProperty);
}

/** Measure native wrapping and line height while leaving the consumer's inline styles intact. */
export function resizeTextarea(element: HTMLTextAreaElement, minRows: number, maxRows: number) {
  if (!element.isConnected || element.clientWidth === 0) return;
  const view = element.ownerDocument.defaultView;
  if (!view) return;
  const computed = view.getComputedStyle(element);
  const px = (value: string) => parseFloat(value) || 0;
  const lineHeight = px(computed.lineHeight) || px(computed.fontSize) * 1.5;
  if (!lineHeight) return;
  const padding = px(computed.paddingTop) + px(computed.paddingBottom);
  const border = px(computed.borderTopWidth) + px(computed.borderBottomWidth);
  const borderBox = computed.boxSizing === "border-box";
  const extra = borderBox ? padding + border : 0;

  // Collapsing the current height also allows the textarea to shrink when text is deleted.
  const { height, minHeight, maxHeight, overflowY } = element.style;
  element.style.height = "0px";
  element.style.minHeight = "0px";
  element.style.maxHeight = "none";
  element.style.overflowY = Number.isFinite(maxRows) ? "auto" : "hidden";
  let naturalHeight: number;
  try {
    naturalHeight = element.scrollHeight + (borderBox ? border : -padding);
  } finally {
    element.style.height = height;
    element.style.minHeight = minHeight;
    element.style.maxHeight = maxHeight;
    element.style.overflowY = overflowY;
  }

  const minimum = Math.ceil(lineHeight * minRows + extra);
  const maximum = Math.ceil(lineHeight * maxRows + extra);
  element.style.setProperty(
    heightProperty,
    Math.min(maximum, Math.max(minimum, naturalHeight)) + "px",
  );
}
