import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Textarea.module.css";

export type TextareaVariant = "outline" | "filled" | "ghost";
export type TextareaSize = "sm" | "md" | "lg";
export type TextareaRadius = "none" | "sm" | "md" | "lg";
export type TextareaResize = "none" | "vertical" | "horizontal" | "both";

export interface TextareaOwnProps {
  variant?: TextareaVariant;
  size?: TextareaSize;
  radius?: TextareaRadius;
  resize?: TextareaResize;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
}

export type TextareaProps = TextareaOwnProps &
  Omit<ComponentPropsWithoutRef<"textarea">, keyof TextareaOwnProps>;

export function Textarea(rawProps: TextareaProps) {
  const { variant, size, radius, resize, error, success, fullWidth, rows, className, ...props } =
    useComponentProps("Textarea", rawProps, {
      variant: "outline",
      size: "md",
      radius: "md",
      resize: "vertical",
      error: false,
      success: false,
      fullWidth: false,
      rows: 3,
    });

  const classes = clsx(
    styles.textarea,
    variant && styles[`variant-${variant}`],
    size && styles[`size-${size}`],
    radius && styles[`radius-${radius}`],
    resize && styles[`resize-${resize}`],
    error && styles.error,
    !error && success && styles.success,
    fullWidth && styles.fullWidth,
    className,
  );

  return (
    <textarea
      rows={rows}
      className={classes}
      {...props}
      aria-invalid={error || props["aria-invalid"] || undefined}
    />
  );
}
