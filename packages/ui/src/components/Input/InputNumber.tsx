import { NumberField, type NumberFieldRootProps } from "@base-ui/react/number-field";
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
import type { InputRadius, InputSize, InputVariant } from "./Input";
import inputStyles from "./Input.module.css";
import styles from "./InputNumber.module.css";

type NumericOptions = Pick<
  NumberFieldRootProps,
  | "min"
  | "max"
  | "step"
  | "smallStep"
  | "largeStep"
  | "allowOutOfRange"
  | "allowWheelScrub"
  | "snapOnStep"
  | "format"
  | "locale"
>;

export interface InputNumberOwnProps extends NumericOptions {
  value?: number | null;
  defaultValue?: number;
  onChange?: (value: number | null) => void;
  onCommit?: (value: number | null) => void;
  precision?: number;
  controls?: boolean;
  controlsPosition?: "start" | "end" | "split";
  variant?: InputVariant;
  size?: InputSize;
  radius?: InputRadius;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  classNames?: {
    root?: string;
    input?: string;
    prefix?: string;
    suffix?: string;
    icon?: string;
    controls?: string;
    stepper?: string;
  };
}

export type InputNumberProps = InputNumberOwnProps &
  Omit<
    ComponentProps<"input">,
    | keyof InputNumberOwnProps
    | "type"
    | "maxLength"
    | "minLength"
    | "pattern"
    | "multiple"
    | "children"
  >;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function normalizeValue(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function NumberStepper({
  direction,
  disabled,
  className,
}: {
  direction: "decrement" | "increment";
  disabled?: boolean;
  className?: string;
}) {
  const decrease = direction === "decrement";
  const Stepper = decrease ? NumberField.Decrement : NumberField.Increment;
  return (
    <Stepper
      disabled={disabled}
      className={clsx(styles.stepper, className)}
      aria-label={decrease ? "Decrease value" : "Increase value"}
    >
      {/* Canonical Kreattix Minus / Plus, without adding a runtime icon dependency. */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={decrease ? "M4 12H20" : "M12 4V20M4 12H20"} />
      </svg>
    </Stepper>
  );
}

export function InputNumber(rawProps: InputNumberProps) {
  const {
    value,
    defaultValue,
    onChange,
    onCommit,
    min,
    max,
    step,
    smallStep,
    largeStep,
    allowOutOfRange,
    allowWheelScrub,
    snapOnStep,
    format,
    locale,
    precision,
    controls = true,
    controlsPosition = "end",
    id,
    name,
    form,
    required,
    disabled,
    readOnly,
    variant: variantProp,
    size: sizeProp,
    radius: radiusProp,
    error: errorProp,
    success: successProp,
    fullWidth: fullWidthProp,
    prefix: prefixProp,
    suffix: suffixProp,
    startIcon: startIconProp,
    endIcon: endIconProp,
    className,
    classNames,
    style,
    dir,
    ref,
    ...inputProps
  } = rawProps;
  const { variant, size, radius, error, success, fullWidth, prefix, suffix, startIcon, endIcon } =
    useComponentProps(
      "Input",
      {
        variant: variantProp,
        size: sizeProp,
        radius: radiusProp,
        error: errorProp,
        success: successProp,
        fullWidth: fullWidthProp,
        prefix: prefixProp,
        suffix: suffixProp,
        startIcon: startIconProp,
        endIcon: endIconProp,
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

  const controlled = value !== undefined;
  const [resetKey, setResetKey] = useState(0);
  const visibleRef = useRef<HTMLInputElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef(false);
  const setVisibleRef = useCallback(
    (node: HTMLInputElement | null) => {
      visibleRef.current = node;
      if (typeof ref === "function") {
        const cleanup = ref(node);
        if (typeof cleanup === "function")
          return () => {
            visibleRef.current = null;
            cleanup();
          };
      } else if (ref) ref.current = node;
    },
    [ref],
  );

  // Base UI owns numeric editing and the submitted hidden input. Native reset
  // must also reset its editing buffer; a keyed reset is limited to uncontrolled
  // fields, not ordinary edits or visibility/state changes.
  useEffect(() => {
    if (controlled) return;
    const input = visibleRef.current;
    if (!input) return;
    const onReset = (event: Event) => {
      if (event.target !== hiddenRef.current?.form) return;
      queueMicrotask(() => {
        if (event.defaultPrevented || !visibleRef.current) return;
        restoreFocus.current =
          visibleRef.current.ownerDocument.activeElement === visibleRef.current;
        setResetKey((key) => key + 1);
      });
    };
    input.ownerDocument.addEventListener("reset", onReset);
    return () => input.ownerDocument.removeEventListener("reset", onReset);
  }, [controlled]);
  useIsomorphicLayoutEffect(() => {
    if (restoreFocus.current) {
      restoreFocus.current = false;
      visibleRef.current?.focus();
    }
  }, [resetKey]);

  const digits =
    typeof precision === "number" && Number.isFinite(precision)
      ? Math.min(20, Math.max(0, Math.trunc(precision)))
      : undefined;
  const formatOptions =
    digits === undefined
      ? format
      : { ...format, minimumFractionDigits: digits, maximumFractionDigits: digits };

  const split = controls && controlsPosition === "split";
  const startControls = controls && controlsPosition === "start";
  const adjacentControls =
    controls && !split ? (
      <span
        className={clsx(
          styles.controls,
          startControls && styles.controlsStart,
          classNames?.controls,
        )}
      >
        <NumberStepper direction="decrement" disabled={readOnly} className={classNames?.stepper} />
        <NumberStepper direction="increment" disabled={readOnly} className={classNames?.stepper} />
      </span>
    ) : null;

  return (
    <NumberField.Root
      key={resetKey}
      id={id}
      name={name}
      form={form}
      value={controlled ? normalizeValue(value) : undefined}
      defaultValue={normalizeValue(defaultValue) ?? undefined}
      min={min}
      max={max}
      step={step}
      smallStep={smallStep}
      largeStep={largeStep}
      allowOutOfRange={allowOutOfRange}
      allowWheelScrub={allowWheelScrub}
      snapOnStep={snapOnStep}
      format={formatOptions}
      locale={locale}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      inputRef={hiddenRef}
      onValueChange={(next) => onChange?.(next)}
      onValueCommitted={(next) => onCommit?.(next)}
      className={clsx(styles.root, fullWidth && styles.fullWidth, className, classNames?.root)}
      style={style}
      dir={dir}
      data-kx-input-number=""
    >
      <NumberField.Group
        className={clsx(
          inputStyles.wrapper,
          inputStyles[`variant-${variant}`],
          inputStyles[`size-${size}`],
          inputStyles[`radius-${radius}`],
          error && inputStyles.error,
          !error && success && inputStyles.success,
          disabled && inputStyles.disabled,
          fullWidth && inputStyles.fullWidth,
          styles.group,
          split && styles.split,
        )}
      >
        {startControls ? (
          adjacentControls
        ) : split ? (
          <span className={clsx(styles.splitControl, classNames?.controls)}>
            <NumberStepper
              direction="decrement"
              disabled={readOnly}
              className={classNames?.stepper}
            />
          </span>
        ) : null}
        {startIcon != null && (
          <span className={clsx(inputStyles.icon, classNames?.icon)}>{startIcon}</span>
        )}
        {prefix != null && (
          <span className={clsx(inputStyles.adornment, classNames?.prefix)}>{prefix}</span>
        )}
        <NumberField.Input
          {...inputProps}
          ref={setVisibleRef}
          className={clsx(
            inputStyles.input,
            styles.input,
            split && styles.centered,
            classNames?.input,
          )}
          aria-invalid={error || inputProps["aria-invalid"] || undefined}
        />
        {suffix != null && (
          <span className={clsx(inputStyles.adornment, classNames?.suffix)}>{suffix}</span>
        )}
        {endIcon != null && (
          <span className={clsx(inputStyles.icon, classNames?.icon)}>{endIcon}</span>
        )}
        {split ? (
          <span className={clsx(styles.splitControl, classNames?.controls)}>
            <NumberStepper
              direction="increment"
              disabled={readOnly}
              className={classNames?.stepper}
            />
          </span>
        ) : startControls ? null : (
          adjacentControls
        )}
      </NumberField.Group>
    </NumberField.Root>
  );
}
