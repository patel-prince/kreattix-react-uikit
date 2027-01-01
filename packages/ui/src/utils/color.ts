function srgbToLinear(channel: number) {
  const value = Math.min(1, Math.max(0, channel));
  return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}

function luminanceFromLinear(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Relative luminance (WCAG) of a computed CSS color, or null when the format is unknown. */
export function relativeLuminance(color: string): number | null {
  const value = color.trim();

  const rgb = value.match(/^rgba?\(\s*([\d.]+%?)[,\s]+([\d.]+%?)[,\s]+([\d.]+%?)/i);
  if (rgb) {
    const channels = rgb.slice(1, 4).map((part) => {
      const parsed = parseFloat(part);
      const channel = part.endsWith("%") ? parsed / 100 : parsed / 255;
      return srgbToLinear(channel);
    });
    if (channels.some(Number.isNaN)) return null;
    return luminanceFromLinear(channels[0], channels[1], channels[2]);
  }

  const srgb = value.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
  if (srgb) {
    const channels = srgb.slice(1, 4).map((part) => srgbToLinear(parseFloat(part)));
    if (channels.some(Number.isNaN)) return null;
    return luminanceFromLinear(channels[0], channels[1], channels[2]);
  }

  const oklch = value.match(/^oklch\(\s*([\d.]+%?)\s+([\d.e+-]+)\s+([\d.e+-]+|none)/i);
  if (oklch) {
    const lightness = oklch[1].endsWith("%") ? parseFloat(oklch[1]) / 100 : parseFloat(oklch[1]);
    const chroma = parseFloat(oklch[2]);
    const hue = ((oklch[3].toLowerCase() === "none" ? 0 : parseFloat(oklch[3])) * Math.PI) / 180;
    const a = chroma * Math.cos(hue);
    const b = chroma * Math.sin(hue);
    const l = Math.pow(lightness + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(lightness - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(lightness - 0.0894841775 * a - 1.291485548 * b, 3);
    const clamp = (channel: number) => Math.min(1, Math.max(0, channel));
    const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
    const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
    const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
    return luminanceFromLinear(r, g, bl);
  }

  return null;
}

export function needsDarkForeground(luminance: number) {
  const contrastWithBlack = (luminance + 0.05) / 0.05;
  const contrastWithWhite = 1.05 / (luminance + 0.05);
  return contrastWithBlack >= contrastWithWhite;
}
