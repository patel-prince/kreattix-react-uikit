import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Spinner.module.css";

export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SpinnerColor =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "current";
export type SpinnerVariant =
  | "ring"
  | "arc"
  | "dual-ring"
  | "dots"
  | "bars"
  | "orbit"
  | "pulse"
  | "grid";

export interface SpinnerOwnProps {
  variant?: SpinnerVariant;
  size?: SpinnerSize;
  color?: SpinnerColor;
  label?: string;
}

export type SpinnerProps = SpinnerOwnProps &
  Omit<ComponentPropsWithoutRef<"span">, keyof SpinnerOwnProps>;

export function Spinner(rawProps: SpinnerProps) {
  const { variant, size, color, label, className, ...props } = useComponentProps(
    "Spinner",
    rawProps,
    {
      variant: "ring",
      size: "md",
      color: "primary",
      label: "Loading",
    },
  );

  const classes = clsx(
    styles.spinner,
    size && styles[`size-${size}`],
    color && styles[`color-${color}`],
    className,
  );

  return (
    <span
      className={classes}
      {...props}
      role={props.role ?? "status"}
      aria-label={props["aria-label"] ?? label}
    >
      {variant === "dots" ? (
        <span className={styles.dots} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
      ) : variant === "bars" ? (
        <span className={styles.bars} aria-hidden="true">
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
      ) : variant === "orbit" ? (
        <span className={styles.orbit} aria-hidden="true">
          <span className={styles.orbitDot} />
          <span className={styles.orbitDot} />
          <span className={styles.orbitDot} />
          <span className={styles.orbitDot} />
        </span>
      ) : variant === "arc" ? (
        <svg
          className={styles.svg}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
      ) : variant === "dual-ring" ? (
        <svg
          className={styles.svg}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M12 3a9 9 0 0 1 9 9" />
          <path d="M12 21a9 9 0 0 1-9-9" />
        </svg>
      ) : variant === "pulse" ? (
        <span className={styles.pulse} aria-hidden="true" />
      ) : variant === "grid" ? (
        <span className={styles.grid} aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className={styles.gridDot} />
          ))}
        </span>
      ) : (
        <svg
          className={styles.svg}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" opacity="0.2" />
          <path d="M12 3a9 9 0 0 1 9 9" />
        </svg>
      )}
    </span>
  );
}
