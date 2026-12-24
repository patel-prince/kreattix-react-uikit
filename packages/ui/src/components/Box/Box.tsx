import clsx from "clsx";
import { cloneElement, isValidElement } from "react";
import type { ComponentProps, CSSProperties, ElementType, ReactNode, Ref } from "react";
import { useComponentProps } from "../ThemeProvider";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import { isResponsive, omitUndefined } from "../../utils/style";
import styles from "./Box.module.css";

export type BoxSpace = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | "auto";
export type BoxResponsiveSpace = Partial<Record<Breakpoint, BoxSpace>>;
export type BoxSpaceProp = ResponsiveValue<BoxSpace>;
export type BoxBg = "body" | "surface" | "surface-alt" | "primary" | "primary-alt" | "transparent";
export type BoxColor =
  | "text"
  | "muted"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "inverse";
export type BoxRadius = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
export type BoxShadow = "none" | "sm" | "md" | "lg";
export type BoxDisplay = "block" | "inline-block" | "flex" | "inline-flex" | "grid" | "none";
export type BoxOverflow = "auto" | "hidden" | "scroll" | "visible";
export type BoxPosition = "static" | "relative" | "absolute" | "fixed" | "sticky";
export type BoxInset = 0 | "auto";
export type BoxZIndex = 0 | 10 | 20 | 30 | 40 | 50 | "auto";
export type BoxBorderColor =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "text"
  | "transparent";
export type BoxBorderStyle = "solid" | "dashed" | "dotted" | "none";
export type BoxCursor = "default" | "pointer" | "text" | "move" | "grab" | "not-allowed" | "wait";
export type BoxTextAlign = "start" | "center" | "end" | "justify";
export type BoxSizeValue =
  | 0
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
  | "auto"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl";

export interface BoxOwnProps<T extends ElementType = "div"> {
  as?: T;
  asChild?: boolean;
  p?: BoxSpaceProp;
  px?: BoxSpaceProp;
  py?: BoxSpaceProp;
  pt?: BoxSpaceProp;
  pr?: BoxSpaceProp;
  pb?: BoxSpaceProp;
  pl?: BoxSpaceProp;
  m?: BoxSpaceProp;
  mx?: BoxSpaceProp;
  my?: BoxSpaceProp;
  mt?: BoxSpaceProp;
  mr?: BoxSpaceProp;
  mb?: BoxSpaceProp;
  ml?: BoxSpaceProp;
  bg?: BoxBg;
  color?: BoxColor;
  radius?: BoxRadius;
  shadow?: BoxShadow;
  border?: boolean;
  borderTop?: boolean;
  borderRight?: boolean;
  borderBottom?: boolean;
  borderLeft?: boolean;
  /** Logical start border. It flips side in RTL. */
  borderStart?: boolean;
  /** Logical end border. It flips side in RTL. */
  borderEnd?: boolean;
  borderColor?: BoxBorderColor;
  borderStyle?: BoxBorderStyle;
  position?: BoxPosition;
  top?: BoxInset;
  right?: BoxInset;
  bottom?: BoxInset;
  left?: BoxInset;
  inset?: 0;
  zIndex?: BoxZIndex;
  display?: BoxDisplay;
  overflow?: BoxOverflow;
  overflowX?: BoxOverflow;
  overflowY?: BoxOverflow;
  w?: BoxSizeValue;
  h?: BoxSizeValue;
  minW?: BoxSizeValue;
  maxW?: BoxSizeValue;
  minH?: BoxSizeValue;
  maxH?: BoxSizeValue;
  cursor?: BoxCursor;
  textAlign?: BoxTextAlign;
  /** Hide the content for sighted users but keep it for screen readers. */
  visuallyHidden?: boolean;
  children?: ReactNode;
}

export type BoxProps<T extends ElementType = "div"> = BoxOwnProps<T> &
  Omit<ComponentProps<T>, keyof BoxOwnProps<T>>;

function resolveSpace(value?: BoxSpace): string | undefined {
  if (value === undefined) return undefined;
  if (value === 0) return "0px";
  if (value === "auto") return "auto";
  return `var(--kx-space-${value})`;
}

const SPACE_KEYS = [
  "p",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "m",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
] as const;

type BoxSpaceKey = (typeof SPACE_KEYS)[number];

function getResponsiveVars(
  prefix: BoxSpaceKey,
  value?: BoxSpaceProp,
): Record<string, string | undefined> {
  if (!isResponsive(value)) return {};
  return {
    [`--kx-${prefix}-xs`]: resolveSpace(value.xs),
    [`--kx-${prefix}-sm`]: resolveSpace(value.sm),
    [`--kx-${prefix}-md`]: resolveSpace(value.md),
    [`--kx-${prefix}-lg`]: resolveSpace(value.lg),
    [`--kx-${prefix}-xl`]: resolveSpace(value.xl),
  };
}

interface BoxChildProps {
  className?: string;
  style?: CSSProperties;
  ref?: Ref<unknown>;
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") {
        ref(node);
      } else if (ref && typeof ref === "object") {
        (ref as { current: T | null }).current = node;
      }
    }
  };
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
    borderTop,
    borderRight,
    borderBottom,
    borderLeft,
    borderStart,
    borderEnd,
    borderColor,
    borderStyle,
    position,
    top,
    right,
    bottom,
    left,
    inset,
    zIndex,
    display,
    overflow,
    overflowX,
    overflowY,
    w,
    h,
    minW,
    maxW,
    minH,
    maxH,
    cursor,
    textAlign,
    visuallyHidden,
    className,
    style,
    children,
    ref,
    ...props
  } = useComponentProps("Box", rawProps as BoxProps<"div">, {});

  const Component = (as ?? "div") as ElementType;

  const spaceEntries = { p, px, py, pt, pr, pb, pl, m, mx, my, mt, mr, mb, ml };
  const spaceClasses: string[] = [];
  let respVars: Record<string, string | undefined> | undefined;

  for (const key of SPACE_KEYS) {
    const val = spaceEntries[key];
    if (val === undefined) continue;
    if (isResponsive(val)) {
      spaceClasses.push(styles[`${key}-responsive`]);
      respVars ??= {};
      Object.assign(respVars, getResponsiveVars(key, val));
    } else {
      spaceClasses.push(styles[`${key}-${val}`]);
    }
  }

  const classes = clsx(
    bg && styles[`bg-${bg}`],
    color && styles[`color-${color}`],
    radius && styles[`radius-${radius}`],
    shadow && styles[`shadow-${shadow}`],
    display && styles[`display-${display}`],
    overflow && styles[`overflow-${overflow}`],
    overflowX && styles[`overflowX-${overflowX}`],
    overflowY && styles[`overflowY-${overflowY}`],
    border && styles.border,
    borderTop && styles.borderTop,
    borderRight && styles.borderRight,
    borderBottom && styles.borderBottom,
    borderLeft && styles.borderLeft,
    borderStart && styles.borderStart,
    borderEnd && styles.borderEnd,
    borderColor && styles[`borderColor-${borderColor}`],
    borderStyle && styles[`borderStyle-${borderStyle}`],
    position && styles[`position-${position}`],
    top !== undefined && styles[`top-${top}`],
    right !== undefined && styles[`right-${right}`],
    bottom !== undefined && styles[`bottom-${bottom}`],
    left !== undefined && styles[`left-${left}`],
    inset !== undefined && styles[`inset-${inset}`],
    zIndex !== undefined && styles[`z-${zIndex}`],
    w !== undefined && styles[`w-${w}`],
    h !== undefined && styles[`h-${h}`],
    minW !== undefined && styles[`minW-${minW}`],
    maxW !== undefined && styles[`maxW-${maxW}`],
    minH !== undefined && styles[`minH-${minH}`],
    maxH !== undefined && styles[`maxH-${maxH}`],
    cursor && styles[`cursor-${cursor}`],
    textAlign && styles[`textAlign-${textAlign}`],
    visuallyHidden && styles.visuallyHidden,
    spaceClasses,
    className,
  );

  const computedStyle: CSSProperties | undefined = respVars
    ? { ...omitUndefined(respVars), ...style }
    : style;

  if (asChild && isValidElement<BoxChildProps>(children)) {
    const childProps = children.props;
    const mergedRef =
      ref || childProps.ref
        ? mergeRefs(childProps.ref, ref as Ref<unknown> | undefined)
        : undefined;
    const mergedStyle =
      computedStyle || childProps.style
        ? { ...computedStyle, ...childProps.style }
        : undefined;
    return cloneElement(children, {
      ...props,
      ...(mergedRef ? { ref: mergedRef } : null),
      className: clsx(classes, childProps.className) || undefined,
      style: mergedStyle,
      "data-kx-box": "",
    } as unknown as BoxChildProps);
  }

  return (
    <Component
      className={classes || undefined}
      style={computedStyle}
      ref={ref}
      data-kx-box=""
      {...props}
    >
      {children}
    </Component>
  );
}
