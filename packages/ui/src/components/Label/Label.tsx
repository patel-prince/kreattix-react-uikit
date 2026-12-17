import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Label.module.css";

export type LabelSize = "sm" | "md" | "lg";

export interface LabelOwnProps {
  size?: LabelSize;
  required?: boolean;
  disabled?: boolean;
}

export type LabelProps = LabelOwnProps &
  Omit<ComponentPropsWithoutRef<"label">, keyof LabelOwnProps>;

export function Label(rawProps: LabelProps) {
  const { size, required, disabled, children, className, ...props } = useComponentProps(
    "Label",
    rawProps,
    {
      size: "md",
      required: false,
      disabled: false,
    },
  );

  const classes = clsx(
    styles.label,
    size && styles[`size-${size}`],
    disabled && styles.disabled,
    className,
  );

  return (
    <label className={classes} {...props}>
      {children}
      {required ? (
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      ) : null}
    </label>
  );
}
