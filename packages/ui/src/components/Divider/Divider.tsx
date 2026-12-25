import clsx from "clsx";
import { cloneElement, Fragment, isValidElement, type ElementType, type ReactNode } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import { hasRenderableNode } from "../../utils/react";
import styles from "./Divider.module.css";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "solid" | "dashed" | "dotted";
export type DividerColor =
  | "default"
  | "muted"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";
export type DividerLabelPosition = "start" | "center" | "end";

export interface DividerOwnProps {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  color?: DividerColor;
  label?: ReactNode;
  labelPosition?: DividerLabelPosition;
}

export type DividerProps<T extends ElementType = "div"> = DividerOwnProps &
  Omit<BoxProps<T>, keyof DividerOwnProps>;

function DividerRoot<T extends ElementType = "div">(rawProps: DividerProps<T>) {
  const {
    orientation,
    variant,
    color,
    label,
    labelPosition,
    className,
    as,
    asChild,
    children,
    ...props
  } = useComponentProps("Divider", rawProps as DividerProps<"div">, {
    orientation: "horizontal",
    variant: "solid",
    color: "default",
    labelPosition: "center",
  });
  const slot =
    asChild && isValidElement<{ children?: ReactNode }>(children) && children.type !== Fragment
      ? children
      : undefined;
  const rootElement = slot?.type ?? as;
  const hasLabel = orientation === "horizontal" && rootElement !== "hr" && hasRenderableNode(label);
  const labelText =
    hasLabel && (typeof label === "string" || typeof label === "number")
      ? String(label)
      : undefined;
  const content = hasLabel ? <span className={styles.labelText}>{label}</span> : null;
  const rendered =
    slot && (content || slot.props.children != null)
      ? cloneElement(slot, {}, content)
      : (slot ?? content);

  const classes = clsx(
    styles.divider,
    hasLabel ? styles.withLabel : orientation === "vertical" ? styles.vertical : styles.horizontal,
    hasLabel && styles[`label-${labelPosition}`],
    styles[`variant-${variant}`],
    styles[`color-${color}`],
    className,
  );

  return (
    <Box
      as={as}
      asChild={Boolean(slot)}
      role="separator"
      aria-orientation={orientation}
      aria-label={labelText}
      className={classes}
      {...(props as BoxProps<"div">)}
    >
      {rendered}
    </Box>
  );
}

export const Divider = DividerRoot as <T extends ElementType = "div">(
  props: DividerProps<T>,
) => React.ReactElement | null;
