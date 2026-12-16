import type { ElementType, ReactNode } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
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
  const { orientation, variant, color, label, labelPosition, className, ...props } =
    useComponentProps("Divider", rawProps as DividerProps<"div">, {
      orientation: "horizontal",
      variant: "solid",
      color: "default",
      labelPosition: "center",
    });

  const hasLabel =
    label !== undefined && label !== null && label !== "" && orientation === "horizontal";

  const classes = [
    styles.divider,
    hasLabel ? styles.withLabel : orientation === "vertical" ? styles.vertical : styles.horizontal,
    hasLabel && labelPosition ? styles[`label-${labelPosition}`] : "",
    variant ? styles[`variant-${variant}`] : "",
    color ? styles[`color-${color}`] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Box
      role="separator"
      aria-orientation={orientation}
      className={classes}
      {...(props as BoxProps<"div">)}
    >
      {hasLabel ? <span>{label}</span> : null}
    </Box>
  );
}

export const Divider = DividerRoot as <T extends ElementType = "div">(
  props: DividerProps<T>,
) => React.ReactElement | null;
