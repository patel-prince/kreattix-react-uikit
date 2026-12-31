import { Input as BaseInput } from "@base-ui/react/input";
import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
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

export type InputProps = InputOwnProps & Omit<ComponentProps<"input">, keyof InputOwnProps>;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const NON_CLEARABLE_TYPES = new Set([
  "button",
  "checkbox",
  "color",
  "file",
  "hidden",
  "image",
  "radio",
  "range",
  "reset",
  "submit",
]);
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
    readOnly,
    type,
    dir,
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
  const [hasValue, setHasValue] = useState(() => String(value ?? defaultValue ?? "") !== "");
  const canClear = clearable && !disabled && !readOnly && !NON_CLEARABLE_TYPES.has(type ?? "text");
  const showClear = canClear && hasValue;

  const { ref: externalRef, ...restProps } = props;
  const setRefs = useCallback(
    (el: HTMLInputElement | null) => {
      inputRef.current = el;
      if (typeof externalRef === "function") {
        const cleanup = externalRef(el);
        if (typeof cleanup === "function") {
          return () => {
            inputRef.current = null;
            cleanup();
          };
        }
      } else if (externalRef) externalRef.current = el;
    },
    [externalRef],
  );

  // Reflect the actual native value, including browser sanitization of typed inputs.
  useIsomorphicLayoutEffect(() => {
    setHasValue(Boolean(inputRef.current?.value));
  }, [value, defaultValue, type]);

  // Native form.reset() does not fire an input/change event. Observe its post-reset value.
  useEffect(() => {
    const input = inputRef.current;
    if (!input || !clearable || isControlled) return;
    const onReset = (event: Event) => {
      if (event.target !== input.form) return;
      queueMicrotask(() => {
        if (inputRef.current === input) setHasValue(Boolean(input.value));
      });
    };
    input.ownerDocument.addEventListener("reset", onReset);
    return () => input.ownerDocument.removeEventListener("reset", onReset);
  }, [clearable, isControlled]);

  const handleChange: ComponentProps<"input">["onChange"] = (e) => {
    if (!isControlled) setHasValue(e.currentTarget.value !== "");
    onChange?.(e);
  };

  const handleClear = () => {
    const input = inputRef.current;
    if (!canClear || !input || !input.value || input.readOnly || input.matches(":disabled")) return;
    const view = input.ownerDocument.defaultView;
    if (!view) return;
    const setNativeValue = Object.getOwnPropertyDescriptor(
      view.HTMLInputElement.prototype,
      "value",
    )?.set;
    if (!setNativeValue) return;
    // Use the native setter and a real bubbling input event so React and Form receive onChange.
    // Controlled parents remain authoritative; React restores the value if they reject clearing.
    setNativeValue.call(input, "");
    input.dispatchEvent(new view.Event("input", { bubbles: true }));
    onClear?.();
    input.focus();
  };
  return (
    <div className={wrapperClasses} style={style} dir={dir}>
      {startIcon ? <span className={clsx(styles.icon, classNames?.icon)}>{startIcon}</span> : null}
      <BaseInput
        {...restProps}
        ref={setRefs}
        className={clsx(styles.input, classNames?.input)}
        disabled={disabled}
        readOnly={readOnly}
        type={type}
        dir={dir}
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
