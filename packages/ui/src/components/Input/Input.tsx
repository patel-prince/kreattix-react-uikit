import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Input.module.css";

export type InputVariant = "outline" | "filled" | "ghost";
export type InputSize = "sm" | "md" | "lg";
export type InputRadius = "none" | "sm" | "md" | "lg" | "full";

export interface InputOwnProps {
  variant?: InputVariant;
  size?: InputSize;
  radius?: InputRadius;
  error?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

export type InputProps = InputOwnProps &
  Omit<ComponentPropsWithoutRef<"input">, keyof InputOwnProps>;

export function Input(rawProps: InputProps) {
  const {
    variant,
    size,
    radius,
    error,
    fullWidth,
    startIcon,
    endIcon,
    clearable,
    onClear,
    disabled,
    value,
    className,
    style,
    ...props
  } = useComponentProps("Input", rawProps, {
    variant: "outline",
    size: "md",
    radius: "md",
    error: false,
    fullWidth: false,
    clearable: false,
  });

  const wrapperClasses = [
    styles.wrapper,
    variant ? styles[`variant-${variant}`] : "",
    size ? styles[`size-${size}`] : "",
    radius ? styles[`radius-${radius}`] : "",
    error ? styles.error : "",
    fullWidth ? styles.fullWidth : "",
    disabled ? styles.disabled : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const showClear = clearable && !disabled && value !== undefined && value !== "";

  return (
    <div className={wrapperClasses} style={style}>
      {startIcon ? <span className={styles.icon}>{startIcon}</span> : null}
      <BaseInput
        className={styles.input}
        disabled={disabled}
        value={value}
        {...props}
        aria-invalid={error || props["aria-invalid"] || undefined}
      />
      {showClear ? (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClear}
          aria-label="Clear input"
        >
          ×
        </button>
      ) : null}
      {endIcon ? <span className={styles.icon}>{endIcon}</span> : null}
    </div>
  );
}
