import { useId, type SVGProps } from "react";

type Reserved =
  | "children"
  | "dangerouslySetInnerHTML"
  | "viewBox"
  | "width"
  | "height"
  | "color"
  | "title"
  | "fill"
  | "fillOpacity"
  | "stroke"
  | "strokeWidth"
  | "strokeOpacity"
  | "strokeLinecap"
  | "strokeLinejoin"
  | "strokeMiterlimit"
  | "preserveAspectRatio"
  | "role"
  | "focusable"
  | "tabIndex";

export type IconCommonProps = Omit<SVGProps<SVGSVGElement>, Reserved> & {
  size?: number | string;
  color?: string;
  title?: string;
};
export type IconProps = IconCommonProps & { strokeWidth?: number };
export type FilledIconProps = IconCommonProps;
type Paint = "outline" | "filled" | "duotone";
type Geometry = "rounded" | "sharp";
type BaseProps = IconProps & {
  paint: Paint;
  geometry: Geometry;
  children: React.ReactNode;
};

function resolveSize(size: number | string): number | string {
  if (typeof size === "number") return Number.isFinite(size) && size > 0 ? size : 24;
  return size.trim() ? size : 24;
}

function resolveStroke(width: number): number {
  if (Number.isFinite(width) && width >= 1 && width <= 3) return width;
  if (import.meta.env.DEV)
    console.warn("Kreattix icon strokeWidth must be between 1 and 3; using 1.5.");
  return 1.5;
}

/** Internal SVG renderer; source geometry and paint come from an individual named export. */
export function IconBase(raw: BaseProps) {
  const {
    paint,
    geometry,
    children,
    size = 24,
    color = "currentColor",
    strokeWidth = 1.5,
    title,
    "aria-hidden": ariaHidden,
    "aria-label": label,
    "aria-labelledby": labelledBy,
    ...native
  } = raw;
  const id = useId();
  const titleId = title ? id + "-title" : undefined;
  const accessibleLabelledBy = labelledBy || (!label ? titleId : undefined);
  const named = Boolean(accessibleLabelledBy || label);
  const hidden = ariaHidden ?? !named;
  const dimension = resolveSize(size);
  const filled = paint === "filled";
  // Native JS callers may pass protected props; do not forward arbitrary markup.
  const { dangerouslySetInnerHTML: _unsafe, ...safeNative } = native as SVGProps<SVGSVGElement>;
  return (
    <svg
      {...safeNative}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={dimension}
      height={dimension}
      color={color === "currentColor" ? undefined : color}
      fill={filled ? "currentColor" : "none"}
      fillOpacity={1}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : resolveStroke(strokeWidth)}
      strokeOpacity={1}
      strokeLinecap={filled ? undefined : geometry === "rounded" ? "round" : "butt"}
      strokeLinejoin={filled ? undefined : geometry === "rounded" ? "round" : "miter"}
      strokeMiterlimit={filled || geometry === "rounded" ? undefined : 2}
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
      tabIndex={undefined}
      aria-hidden={hidden}
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={accessibleLabelledBy}
      role={named && hidden !== true && hidden !== "true" ? "img" : undefined}
    >
      {title && <title id={titleId}>{title}</title>}
      {children}
    </svg>
  );
}
