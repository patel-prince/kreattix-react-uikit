import clsx from "clsx";
import { cloneElement, Fragment, isValidElement, useMemo } from "react";
import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode, Ref } from "react";
import { useComponentProps } from "../ThemeProvider";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import { isResponsive, omitUndefined } from "../../utils/style";
import styles from "./Box.module.css";

export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
export type BoxPaddingProp = ResponsiveValue<BoxPadding>;
export type BoxSpace = BoxPadding | "auto";
export type BoxResponsiveSpace = Partial<Record<Breakpoint, BoxSpace>>;
export type BoxSpaceProp = ResponsiveValue<BoxSpace>;
export type BoxSemanticBg = "success" | "warning" | "danger" | "info";
export type BoxBg =
  | "body"
  | "surface"
  | "surface-subtle"
  | "primary"
  | "primary-subtle"
  | "transparent"
  | BoxSemanticBg
  | `${BoxSemanticBg}-subtle`;
export type BoxColor =
  | "text"
  | "muted"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "inverse"
  | `${"primary" | BoxSemanticBg}-text`;
export type BoxRadius = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
export type BoxShadow = "none" | "sm" | "md" | "lg";
export type BoxDisplay =
  | "block"
  | "inline"
  | "inline-block"
  | "flex"
  | "inline-flex"
  | "grid"
  | "inline-grid"
  | "none";
export type BoxOverflow = "auto" | "hidden" | "scroll" | "visible";
export type BoxPosition = "static" | "relative" | "absolute" | "fixed" | "sticky";
export type BoxInset = 0 | "auto";
export type BoxZIndex = 0 | 10 | 20 | 30 | 40 | 50 | "auto" | "dropdown" | "modal" | "toast";
export type BoxBorderWidth = "thin" | "medium" | "thick";
export type BoxBorderColor =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "transparent";
export type BoxBorderStyle = "solid" | "dashed" | "dotted" | "none";
export type BoxCursor = "default" | "pointer" | "text" | "move" | "grab" | "not-allowed" | "wait";
export type BoxTextAlign = "start" | "center" | "end" | "justify";
export type BoxSizeValue =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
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
export type BoxMaxSizeValue = Exclude<BoxSizeValue, "auto"> | "none";

export interface BoxOwnProps<T extends ElementType = "div"> {
  as?: T;
  asChild?: boolean;
  p?: BoxPaddingProp;
  px?: BoxPaddingProp;
  py?: BoxPaddingProp;
  pt?: BoxPaddingProp;
  pr?: BoxPaddingProp;
  pb?: BoxPaddingProp;
  pl?: BoxPaddingProp;
  ps?: BoxPaddingProp;
  pe?: BoxPaddingProp;
  m?: BoxSpaceProp;
  mx?: BoxSpaceProp;
  my?: BoxSpaceProp;
  mt?: BoxSpaceProp;
  mr?: BoxSpaceProp;
  mb?: BoxSpaceProp;
  ml?: BoxSpaceProp;
  ms?: BoxSpaceProp;
  me?: BoxSpaceProp;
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
  borderWidth?: BoxBorderWidth;
  position?: BoxPosition;
  top?: BoxInset;
  right?: BoxInset;
  bottom?: BoxInset;
  left?: BoxInset;
  inset?: BoxInset;
  zIndex?: BoxZIndex;
  display?: ResponsiveValue<BoxDisplay>;
  overflow?: BoxOverflow;
  overflowX?: BoxOverflow;
  overflowY?: BoxOverflow;
  w?: ResponsiveValue<BoxSizeValue>;
  h?: ResponsiveValue<BoxSizeValue>;
  minW?: ResponsiveValue<BoxSizeValue>;
  maxW?: ResponsiveValue<BoxMaxSizeValue>;
  minH?: ResponsiveValue<BoxSizeValue>;
  maxH?: ResponsiveValue<BoxMaxSizeValue>;
  cursor?: BoxCursor;
  textAlign?: BoxTextAlign;
  /** Hide the content for sighted users but keep it for screen readers. */
  visuallyHidden?: boolean;
  children?: ReactNode;
}

export type BoxProps<T extends ElementType = "div"> = BoxOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof BoxOwnProps<T>>;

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
  "ps",
  "pe",
  "m",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "ms",
  "me",
] as const;

const BREAKPOINTS: Breakpoint[] = ["xs", "sm", "md", "lg", "xl"];
const LAYOUT_KEYS = ["display", "w", "h", "minW", "maxW", "minH", "maxH"] as const;
const NAMED_SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

function addResponsiveClasses<T>(
  key: string,
  value: Partial<Record<Breakpoint, T>>,
  resolve: (value: T) => string | undefined,
  classes: string[],
  vars: Record<string, string | undefined>,
) {
  for (const bp of BREAKPOINTS) {
    const item = value[bp];
    if (item === undefined) continue;
    const resolved = resolve(item);
    if (resolved === undefined) continue;
    classes.push(styles[`${key}-responsive-${bp}`]);
    vars[`--kx-${key}-${bp}`] = resolved;
  }
}

function resolveLayoutValue(
  key: (typeof LAYOUT_KEYS)[number],
  value: BoxDisplay | BoxSizeValue | BoxMaxSizeValue,
) {
  if (key === "display") return String(value);
  if (typeof value === "number") return value <= 10 ? `var(--kx-size-${value})` : `${value}px`;
  if (value === "full") return "100%";
  if (value === "screen") return key.toLowerCase().endsWith("h") ? "100vh" : "100vw";
  if (value === "auto" || value === "none") return value;
  if (NAMED_SIZES.some((size) => size === value)) return `var(--kx-breakpoint-${value})`;
  return undefined;
}

interface BoxChildProps {
  className?: string;
  style?: CSSProperties;
  ref?: Ref<unknown>;
  [key: string]: unknown;
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === "function") {
        const cleanup = ref(node);
        return typeof cleanup === "function" ? cleanup : () => ref(null);
      }
      if (ref) {
        ref.current = node;
        return () => {
          ref.current = null;
        };
      }
      return undefined;
    });

    if (node !== null) {
      return () => {
        for (const cleanup of cleanups) cleanup?.();
      };
    }
  };
}

/** Child events run first; a prevented default cancels the Box handler. */
function mergeChildEvents(childProps: BoxChildProps, parentProps: Record<string, unknown>) {
  const result = { ...parentProps };
  for (const [key, parent] of Object.entries(parentProps)) {
    const child = childProps[key];
    if (!/^on[A-Z]/.test(key) || typeof child !== "function" || typeof parent !== "function")
      continue;
    result[key] = (...args: unknown[]) => {
      child(...args);
      const event = args[0];
      if (
        !event ||
        typeof event !== "object" ||
        !("defaultPrevented" in event) ||
        !event.defaultPrevented
      ) {
        parent(...args);
      }
    };
  }
  return result;
}

type BoxAsChildProps<T extends ElementType> = Omit<BoxProps<T>, "asChild" | "ref"> & {
  asChild: true;
  ref?: Ref<unknown>;
};

export function Box<T extends ElementType = "div">(props: BoxAsChildProps<T>): ReactNode;
export function Box<T extends ElementType = "div">(props: BoxProps<T>): ReactNode;
export function Box<T extends ElementType = "div">(rawProps: BoxProps<T> | BoxAsChildProps<T>) {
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
    ps,
    pe,
    m,
    mx,
    my,
    mt,
    mr,
    mb,
    ml,
    ms,
    me,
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
    borderWidth,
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

  const spaceEntries = { p, px, py, pt, pr, pb, pl, ps, pe, m, mx, my, mt, mr, mb, ml, ms, me };
  const spaceClasses: string[] = [];
  let respVars: Record<string, string | undefined> | undefined;

  for (const key of SPACE_KEYS) {
    const val = spaceEntries[key];
    if (val === undefined) continue;
    if (isResponsive(val)) {
      respVars ??= {};
      addResponsiveClasses(key, val, resolveSpace, spaceClasses, respVars);
    } else {
      spaceClasses.push(styles[`${key}-${val}`]);
    }
  }

  const layoutEntries = { display, w, h, minW, maxW, minH, maxH };
  const layoutClasses: string[] = [];
  for (const key of LAYOUT_KEYS) {
    const value = layoutEntries[key];
    if (value === undefined) continue;
    if (isResponsive(value)) {
      respVars ??= {};
      addResponsiveClasses<BoxDisplay | BoxSizeValue | BoxMaxSizeValue>(
        key,
        value,
        (v) => resolveLayoutValue(key, v),
        layoutClasses,
        respVars,
      );
    } else {
      layoutClasses.push(styles[`${key}-${value}`]);
    }
  }

  const classes = clsx(
    bg && styles[`bg-${bg}`],
    color && styles[`color-${color}`],
    radius && styles[`radius-${radius}`],
    shadow && styles[`shadow-${shadow}`],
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
    borderWidth && styles[`borderWidth-${borderWidth}`],
    position && styles[`position-${position}`],
    top !== undefined && styles[`top-${top}`],
    right !== undefined && styles[`right-${right}`],
    bottom !== undefined && styles[`bottom-${bottom}`],
    left !== undefined && styles[`left-${left}`],
    inset !== undefined && styles[`inset-${inset}`],
    zIndex !== undefined && styles[`z-${zIndex}`],
    cursor && styles[`cursor-${cursor}`],
    textAlign && styles[`textAlign-${textAlign}`],
    visuallyHidden && styles.visuallyHidden,
    spaceClasses,
    layoutClasses,
    className,
  );

  const computedStyle: CSSProperties | undefined = respVars
    ? { ...omitUndefined(respVars), ...style }
    : style;

  const child =
    asChild && isValidElement<BoxChildProps>(children) && children.type !== Fragment
      ? children
      : undefined;
  const childRef = child?.props.ref;
  const mergedRef = useMemo(
    () => (childRef || ref ? mergeRefs(childRef, ref as Ref<unknown> | undefined) : undefined),
    [childRef, ref],
  );

  if (child) {
    const childProps = child.props;
    const mergedStyle =
      computedStyle || childProps.style ? { ...computedStyle, ...childProps.style } : undefined;
    return cloneElement(child, {
      ...mergeChildEvents(childProps, props),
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
