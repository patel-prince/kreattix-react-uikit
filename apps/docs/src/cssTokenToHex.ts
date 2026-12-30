/** Render a CSS color token into the sRGB HEX value needed by native color inputs.
 * The return value is for editing/display only, not a replacement for the canonical token.
 */
export function cssTokenToHex(token: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const color = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  if (!color || !CSS.supports("color", color)) return undefined;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return undefined;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const channels = context.getImageData(0, 0, 1, 1).data;
  return (
    "#" +
    Array.from(channels.slice(0, 3), (channel) => channel.toString(16).padStart(2, "0")).join("")
  );
}
