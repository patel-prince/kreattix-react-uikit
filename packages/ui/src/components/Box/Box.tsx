import clsx from "clsx";
import { cloneElement, Fragment, isValidElement, useMemo } from "react";
import type { ElementType, ReactNode, Ref } from "react";
import { useComponentProps } from "../ThemeProvider";
import { resolveBoxStyles } from "./Box.styles";
import { mergeChildEvents, type BoxChildProps } from "./Box.slot";
import { mergeRefs } from "../../utils/refs";
import type { BoxProps } from "./Box.types";

export type * from "./Box.types";

type BoxAsChildProps<T extends ElementType> = Omit<BoxProps<T>, "asChild" | "ref"> & {
  asChild: true;
  ref?: Ref<unknown>;
};

export function Box<T extends ElementType = "div">(props: BoxAsChildProps<T>): ReactNode;
export function Box<T extends ElementType = "div">(props: BoxProps<T>): ReactNode;
export function Box<T extends ElementType = "div">(rawProps: BoxProps<T> | BoxAsChildProps<T>) {
  const {
    elementProps,
    className: classes,
    style: computedStyle,
  } = resolveBoxStyles(useComponentProps("Box", rawProps as BoxProps<"div">, {}));
  const { as, asChild, children, ref, ...props } = elementProps;
  const Component = as ?? "div";

  const child =
    asChild && isValidElement<BoxChildProps>(children) && children.type !== Fragment
      ? children
      : undefined;
  const childRef = child?.props.ref;
  const hasChild = child !== undefined;
  const mergedRef = useMemo(
    () =>
      hasChild && (childRef || ref)
        ? mergeRefs(childRef, ref as Ref<unknown> | undefined)
        : undefined,
    [hasChild, childRef, ref],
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
    });
  }

  return (
    <Component className={classes} style={computedStyle} ref={ref} data-kx-box="" {...props}>
      {children}
    </Component>
  );
}
