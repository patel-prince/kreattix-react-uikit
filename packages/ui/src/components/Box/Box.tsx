import { cloneElement, isValidElement } from "react";
import type { ComponentPropsWithoutRef, CSSProperties, ElementType, ReactNode } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Box.module.css";

export type BoxSpace = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | "auto";
export interface BoxResponsiveSpace {
  xs?: BoxSpace;
  sm?: BoxSpace;
  md?: BoxSpace;
  lg?: BoxSpace;
  xl?: BoxSpace;
}
export type BoxSpaceProp = BoxSpace | BoxResponsiveSpace;
export type BoxBg = "body" | "surface" | "surface-alt" | "primary" | "primary-alt" | "transparent";
export type BoxColor = "text" | "muted" | "primary" | "success" | "warning" | "danger" | "info";
export type BoxRadius = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
export type BoxShadow = "none" | "sm" | "md" | "lg";
export type BoxDisplay = "block" | "inline-block" | "flex" | "inline-flex" | "grid" | "none";
export type BoxSizeValue =
  | 8
  | 16
  | 24
  | 32
  | 40
  | 48
  | 56
  | 64
  | 72
  | 80
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 1000
  | "screen"
  | "full"
  | "auto";

export interface BoxOwnProps<T extends ElementType = "div"> {
  as?: T;
  asChild?: boolean;
  p?: BoxSpaceProp;
  px?: BoxSpace;
  py?: BoxSpace;
  pt?: BoxSpace;
  pr?: BoxSpace;
  pb?: BoxSpace;
  pl?: BoxSpace;
  m?: BoxSpaceProp;
  mx?: BoxSpace;
  my?: BoxSpace;
  mt?: BoxSpace;
  mr?: BoxSpace;
  mb?: BoxSpace;
  ml?: BoxSpace;
  bg?: BoxBg;
  color?: BoxColor;
  radius?: BoxRadius;
  shadow?: BoxShadow;
  border?: boolean;
  display?: BoxDisplay;
  w?: BoxSizeValue;
  h?: BoxSizeValue;
  minW?: BoxSizeValue;
  maxW?: BoxSizeValue;
  minH?: BoxSizeValue;
  maxH?: BoxSizeValue;
  children?: ReactNode;
}

export type BoxProps<T extends ElementType = "div"> = BoxOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof BoxOwnProps<T>>;

function resolveSpace(value?: BoxSpace): string | undefined {
  if (value === undefined) return undefined;
  if (value === 0) return "0px";
  if (value === "auto") return "auto";
  return `var(--kx-space-${value})`;
}

function isResponsiveSpace(value?: BoxSpaceProp): value is BoxResponsiveSpace {
  return typeof value === "object" && value !== null;
}

function getResponsiveVars(
  prefix: "p" | "m",
  value?: BoxSpaceProp,
): Record<string, string | undefined> {
  if (!isResponsiveSpace(value)) return {};
  return {
    [`--kx-${prefix}-xs`]: resolveSpace(value.xs),
    [`--kx-${prefix}-sm`]: resolveSpace(value.sm),
    [`--kx-${prefix}-md`]: resolveSpace(value.md),
    [`--kx-${prefix}-lg`]: resolveSpace(value.lg),
    [`--kx-${prefix}-xl`]: resolveSpace(value.xl),
  };
}

function resolveSize(value?: BoxSizeValue, axis: "w" | "h" = "w"): string | undefined {
  if (value === undefined) return undefined;
  if (value === "screen") return axis === "w" ? "100vw" : "100vh";
  if (value === "full") return "100%";
  if (value === "auto") return "auto";
  if (typeof value === "number") return value < 10 ? `${value}rem` : `${value}px`;
  return value;
}

export function Box<T extends ElementType = "div">(rawProps: BoxProps<T>) {
  const {
    as,
    asChild,
    p,
    px,
    py,
    pt,
    pr,
    pb,
    pl,
    m,
    mx,
    my,
    mt,
    mr,
    mb,
    ml,
    bg,
    color,
    radius,
    shadow,
    border,
    display,
    w,
    h,
    minW,
    maxW,
    minH,
    maxH,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Box", rawProps as BoxProps<"div">, {});

  const Component = (as ?? "div") as ElementType;

  const classes = [
    bg ? styles[`bg-${bg}`] : "",
    color ? styles[`color-${color}`] : "",
    radius ? styles[`radius-${radius}`] : "",
    shadow ? styles[`shadow-${shadow}`] : "",
    display ? styles[`display-${display}`] : "",
    border ? styles.border : "",
    w !== undefined ? styles[`w-${w}`] : "",
    h !== undefined ? styles[`h-${h}`] : "",
    minW !== undefined ? styles[`minW-${minW}`] : "",
    maxW !== undefined ? styles[`maxW-${maxW}`] : "",
    minH !== undefined ? styles[`minH-${minH}`] : "",
    maxH !== undefined ? styles[`maxH-${maxH}`] : "",
    !isResponsiveSpace(p) && p !== undefined ? styles[`p-${p}`] : "",
    px !== undefined ? styles[`px-${px}`] : "",
    py !== undefined ? styles[`py-${py}`] : "",
    pt !== undefined ? styles[`pt-${pt}`] : "",
    pr !== undefined ? styles[`pr-${pr}`] : "",
    pb !== undefined ? styles[`pb-${pb}`] : "",
    pl !== undefined ? styles[`pl-${pl}`] : "",
    !isResponsiveSpace(m) && m !== undefined ? styles[`m-${m}`] : "",
    mx !== undefined ? styles[`mx-${mx}`] : "",
    my !== undefined ? styles[`my-${my}`] : "",
    mt !== undefined ? styles[`mt-${mt}`] : "",
    mr !== undefined ? styles[`mr-${mr}`] : "",
    mb !== undefined ? styles[`mb-${mb}`] : "",
    ml !== undefined ? styles[`ml-${ml}`] : "",
    isResponsiveSpace(p) ? styles["p-responsive"] : "",
    isResponsiveSpace(m) ? styles["m-responsive"] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const rawStyle: Record<string, string | number | undefined> = {
    ...getResponsiveVars("p", p),
    ...getResponsiveVars("m", m),
  };

  const computedStyle: CSSProperties | undefined =
    Object.keys(rawStyle).length > 0 || style
      ? {
          ...Object.fromEntries(Object.entries(rawStyle).filter(([, v]) => v !== undefined)),
          ...style,
        }
      : undefined;

  if (asChild && isValidElement<{ className?: string; style?: CSSProperties }>(children)) {
    const mergedClass = [classes, children.props.className].filter(Boolean).join(" ");
    return cloneElement(children, {
      ...props,
      className: mergedClass || undefined,
      style: { ...computedStyle, ...children.props.style },
    });
  }

  return (
    <Component className={classes || undefined} style={computedStyle} {...props}>
      {children}
    </Component>
  );
}
