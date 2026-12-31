import { Input as BaseInput } from "@base-ui/react/input";
import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ClipboardEvent,
  type MouseEvent,
} from "react";
import { useComponentProps } from "../ThemeProvider";
import type { InputRadius, InputSize, InputVariant } from "./Input";
import inputStyles from "./Input.module.css";
import styles from "./InputOTP.module.css";

export type InputOTPMode = "numeric" | "alphanumeric";

export interface InputOTPOwnProps {
  length?: number;
  mode?: InputOTPMode;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  masked?: boolean;
  variant?: InputVariant;
  size?: InputSize;
  radius?: InputRadius;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
  classNames?: { root?: string; slot?: string; input?: string };
}

export type InputOTPProps = InputOTPOwnProps &
  Omit<
    ComponentProps<"input">,
    | keyof InputOTPOwnProps
    | "type"
    | "maxLength"
    | "minLength"
    | "pattern"
    | "onChange"
    | "placeholder"
    | "children"
  >;

const MAX_LENGTH = 12;

function normalize(value: string, length: number, mode: InputOTPMode) {
  return String(value ?? "")
    .replace(mode === "numeric" ? /[^0-9]/g : /[^a-zA-Z0-9]/g, "")
    .slice(0, length);
}

export function InputOTP({
  length = 6,
  mode = "numeric",
  value,
  defaultValue = "",
  onChange,
  onComplete,
  masked = false,
  variant: variantProp,
  size: sizeProp,
  radius: radiusProp,
  error: errorProp,
  success: successProp,
  fullWidth: fullWidthProp,
  classNames,
  className,
  style,
  disabled,
  readOnly,
  autoComplete = "one-time-code",
  inputMode,
  onFocus,
  onBlur,
  onSelect,
  onClick,
  onPaste,
  ref,
  ...props
}: InputOTPProps) {
  const { variant, size, radius, error, success, fullWidth } = useComponentProps(
    "Input",
    {
      variant: variantProp,
      size: sizeProp,
      radius: radiusProp,
      error: errorProp,
      success: successProp,
      fullWidth: fullWidthProp,
    },
    {
      variant: "outline",
      size: "md",
      radius: "md",
      error: false,
      success: false,
      fullWidth: false,
    },
  );
  const count = Number.isFinite(length) ? Math.min(MAX_LENGTH, Math.max(1, Math.trunc(length))) : 6;
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(() => normalize(defaultValue, count, mode));
  const current = normalize(controlled ? value : internal, count, mode);
  const [focused, setFocused] = useState(false);
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const nativeRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const setRef = useCallback(
    (node: HTMLInputElement | null) => {
      nativeRef.current = node;
      if (typeof ref === "function") {
        const cleanup = ref(node);
        if (typeof cleanup === "function")
          return () => {
            nativeRef.current = null;
            cleanup();
          };
      } else if (ref) ref.current = node;
    },
    [ref],
  );

  useEffect(() => {
    if (!controlled) setInternal((previous) => normalize(previous, count, mode));
  }, [controlled, count, mode]);

  useEffect(() => {
    if (controlled) return;
    const input = nativeRef.current;
    if (!input) return;
    const handleReset = (event: Event) => {
      if (event.target !== input.form) return;
      queueMicrotask(() => {
        if (nativeRef.current !== input || event.defaultPrevented) return;
        setInternal(normalize(defaultValue, count, mode));
        setSelection({ start: 0, end: 0 });
      });
    };
    input.ownerDocument.addEventListener("reset", handleReset);
    return () => input.ownerDocument.removeEventListener("reset", handleReset);
  }, [controlled, defaultValue, count, mode]);

  function syncSelection(input: HTMLInputElement) {
    const start = Math.min(input.selectionStart ?? current.length, count);
    const end = Math.min(input.selectionEnd ?? start, count);
    setSelection((previous) =>
      previous.start === start && previous.end === end ? previous : { start, end },
    );
  }

  function change(raw: string, caret: number) {
    const next = normalize(raw, count, mode);
    const position = normalize(raw.slice(0, caret), count, mode).length;
    if (!controlled) setInternal(next);
    if (next !== current) {
      onChange?.(next);
      if (next.length === count) onComplete?.(next);
    }
    setSelection({ start: position, end: position });
    // React reconciles the controlled native value before this microtask.
    // A controlled owner may reject an edit; never assign a new value to its input.
    queueMicrotask(() => {
      const input = nativeRef.current;
      if (input && input.ownerDocument.activeElement === input) {
        const index = Math.min(position, input.value.length);
        input.setSelectionRange(index, index);
        syncSelection(input);
      }
    });
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    onPaste?.(event);
    if (event.defaultPrevented || readOnly || disabled || event.currentTarget.matches(":disabled"))
      return;
    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart ?? current.length;
    const end = input.selectionEnd ?? start;
    const pasted = normalize(event.clipboardData.getData("text"), count, mode);
    if (!pasted) return;
    // Pasting a complete OTP replaces the code; partial pastes respect native selection.
    const next =
      pasted.length === count ? pasted : current.slice(0, start) + pasted + current.slice(end);
    change(next, pasted.length === count ? count : start + pasted.length);
  }

  function handleClick(event: MouseEvent<HTMLInputElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.detail !== 1 || !rootRef.current) return;
    const slots = Array.from(rootRef.current.querySelectorAll<HTMLElement>("[data-kx-otp-slot]"));
    let nearest = 0;
    let distance = Infinity;
    for (const [index, slot] of slots.entries()) {
      const bounds = slot.getBoundingClientRect();
      const delta = Math.abs(event.clientX - (bounds.left + bounds.width / 2));
      if (delta < distance) {
        distance = delta;
        nearest = index;
      }
    }
    const position = Math.min(nearest, current.length);
    if (event.shiftKey) return;
    event.currentTarget.setSelectionRange(position, Math.min(position + 1, current.length));
    syncSelection(event.currentTarget);
  }

  const active = Math.min(selection.start, count - 1);
  useEffect(() => {
    const root = rootRef.current;
    if (!focused || !root || root.scrollWidth <= root.clientWidth) return;
    const slot = root.querySelectorAll<HTMLElement>("[data-kx-otp-slot]")[active];
    if (!slot) return;
    const outer = root.getBoundingClientRect();
    const cell = slot.getBoundingClientRect();
    if (cell.left < outer.left + 2) root.scrollLeft += cell.left - outer.left - 2;
    else if (cell.right > outer.right - 2) root.scrollLeft += cell.right - outer.right + 2;
  }, [active, focused]);

  return (
    <div
      ref={rootRef}
      className={clsx(styles.root, fullWidth && styles.fullWidth, className, classNames?.root)}
      style={{ ...style, "--kx-otp-length": count } as CSSProperties}
      data-kx-otp=""
      data-state={error ? "error" : success ? "success" : undefined}
      dir="ltr"
    >
      <div className={styles.track}>
        {Array.from({ length: count }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            data-kx-otp-slot=""
            data-active={
              focused && active === index && selection.start === selection.end ? "" : undefined
            }
            data-selected={
              focused && index >= selection.start && index < selection.end ? "" : undefined
            }
            className={clsx(
              inputStyles.wrapper,
              inputStyles[`variant-${variant}`],
              inputStyles[`size-${size}`],
              inputStyles[`radius-${radius}`],
              error && inputStyles.error,
              !error && success && inputStyles.success,
              styles.slot,
              classNames?.slot,
            )}
          >
            {current[index] ? (masked ? "•" : current[index]) : ""}
          </span>
        ))}
        <BaseInput
          {...props}
          className={clsx(styles.input, classNames?.input)}
          ref={setRef}
          type={masked ? "password" : "text"}
          value={current}
          autoComplete={autoComplete}
          inputMode={inputMode ?? (mode === "numeric" ? "numeric" : "text")}
          autoCapitalize="none"
          spellCheck={false}
          pattern={mode === "numeric" ? `[0-9]{${count}}` : `[A-Za-z0-9]{${count}}`}
          disabled={disabled}
          readOnly={readOnly}
          dir="ltr"
          aria-invalid={error || props["aria-invalid"] || undefined}
          onChange={(event) => {
            if (event.currentTarget.readOnly || event.currentTarget.matches(":disabled")) return;
            change(
              event.currentTarget.value,
              event.currentTarget.selectionStart ?? event.currentTarget.value.length,
            );
          }}
          onFocus={(event) => {
            setFocused(true);
            syncSelection(event.currentTarget);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          onSelect={(event) => {
            syncSelection(event.currentTarget);
            onSelect?.(event);
          }}
          onClick={handleClick}
          onPaste={handlePaste}
        />
      </div>
    </div>
  );
}
