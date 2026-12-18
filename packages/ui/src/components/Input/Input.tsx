import { Input as BaseInput } from "@base-ui/react/input";
import clsx from "clsx";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Input.module.css";

export type InputVariant = "outline" | "filled" | "ghost";
export type InputSize = "sm" | "md" | "lg";
export type InputRadius = "none" | "sm" | "md" | "lg" | "full";

export interface InputClassNames {
  root?: string;
  input?: string;
  icon?: string;
  clearBtn?: string;
}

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
  classNames?: InputClassNames;
}

export type InputProps = InputOwnProps &
  Omit<ComponentProps<"input">, keyof InputOwnProps>;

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
    classNames,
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
    classNames?.root,
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    defaultValue !== undefined ? String(defaultValue) : "",
  );
  const currentValue = isControlled ? String(value) : uncontrolledValue;
  const showClear = clearable && !disabled && currentValue !== "";

  const handleChange: ComponentProps<"input">["onChange"] = (e) => {
    if (!isControlled) setUncontrolledValue(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (!isControlled) {
      setUncontrolledValue("");
      if (inputRef.current) inputRef.current.value = "";
    }
    onClear?.();
    inputRef.current?.focus();
  };

  const { ref: externalRef, ...restProps } = props;
  const setRefs = (el: HTMLInputElement | null) => {
    inputRef.current = el;
    if (typeof externalRef === "function") externalRef(el);
    else if (externalRef) externalRef.current = el;
  };

  return (
    <div className={wrapperClasses} style={style}>
      {startIcon ? <span className={clsx(styles.icon, classNames?.icon)}>{startIcon}</span> : null}
      <BaseInput
        {...restProps}
        ref={setRefs}
        className={clsx(styles.input, classNames?.input)}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-invalid={error || restProps["aria-invalid"] || undefined}
      />
      {showClear ? (
        <button
          type="button"
          className={clsx(styles.clearBtn, classNames?.clearBtn)}
          onClick={handleClear}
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
      {endIcon ? <span className={clsx(styles.icon, classNames?.icon)}>{endIcon}</span> : null}
    </div>
  );
}
