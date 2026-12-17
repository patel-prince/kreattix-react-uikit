import { Input as BaseInput } from "@base-ui/react/input";
import clsx from "clsx";
import { useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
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
  success?: boolean;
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
    success,
    fullWidth,
    startIcon,
    endIcon,
    clearable,
    onClear,
    disabled,
    value,
    defaultValue,
    onChange,
    className,
    style,
    ...props
  } = useComponentProps("Input", rawProps, {
    variant: "outline",
    size: "md",
    radius: "md",
    error: false,
    success: false,
    fullWidth: false,
    clearable: false,
  });

  const wrapperClasses = clsx(
    styles.wrapper,
    variant && styles[`variant-${variant}`],
    size && styles[`size-${size}`],
    radius && styles[`radius-${radius}`],
    error && styles.error,
    !error && success && styles.success,
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    className,
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    defaultValue !== undefined ? String(defaultValue) : "",
  );
  const currentValue = isControlled ? String(value) : uncontrolledValue;
  const showClear = clearable && !disabled && currentValue !== "";

  const handleChange: ComponentPropsWithoutRef<"input">["onChange"] = (e) => {
    if (!isControlled) setUncontrolledValue(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (!isControlled) {
      setUncontrolledValue("");
      if (inputRef.current) inputRef.current.value = "";
    }
    onClear?.();
  };

  return (
    <div className={wrapperClasses} style={style}>
      {startIcon ? <span className={styles.icon}>{startIcon}</span> : null}
      <BaseInput
        ref={inputRef}
        className={styles.input}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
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
          <svg
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      ) : null}
      {endIcon ? <span className={styles.icon}>{endIcon}</span> : null}
    </div>
  );
}
