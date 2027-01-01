import { Switch as BaseSwitch } from "@base-ui/react/switch";
import clsx from "clsx";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Switch.module.css";

export type SwitchVariant = "default" | "thin";
export type SwitchSize = "sm" | "md" | "lg";
export type SwitchColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";
export type SwitchLabelPosition = "start" | "end";

export interface SwitchClassNames {
  root?: string;
  control?: string;
  thumb?: string;
  label?: string;
}

export interface SwitchOwnProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  error?: boolean;
  size?: SwitchSize;
  variant?: SwitchVariant;
  color?: SwitchColor;
  label?: ReactNode;
  labelPosition?: SwitchLabelPosition;
  className?: string;
  classNames?: SwitchClassNames;
  id?: string;
  name?: string;
  form?: string;
  value?: string;
  uncheckedValue?: string;
  dir?: "ltr" | "rtl";
  ref?: ComponentPropsWithRef<"button">["ref"];
  style?: ComponentPropsWithRef<"label">["style"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentPropsWithRef<"button">["aria-invalid"];
}

export type SwitchProps = SwitchOwnProps;

export function Switch(rawProps: SwitchProps) {
  const {
    checked,
    defaultChecked,
    onCheckedChange,
    disabled,
    readOnly,
    required,
    error,
    size,
    variant,
    color,
    label,
    labelPosition,
    className,
    classNames,
    id,
    name,
    form,
    value,
    uncheckedValue,
    dir,
    ref,
    style,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
  } = useComponentProps("Switch", rawProps, {
    size: "md",
    variant: "default",
    color: "primary",
    labelPosition: "end",
    disabled: false,
    readOnly: false,
    required: false,
    error: false,
  });
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const labelId = `${generatedId}-label`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(Boolean(defaultChecked));
  const currentChecked = checked ?? uncontrolledChecked;

  // Base UI owns form serialization. Native reset restores the hidden input;
  // synchronize it and the visible state without notifying the owner.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const reset = (event: Event) => {
      if (event.target !== input.form) return;
      queueMicrotask(() => {
        if (inputRef.current === input && !event.defaultPrevented) {
          const restored = isControlled ? currentChecked : Boolean(defaultChecked);
          input.checked = restored;
          if (!isControlled) setUncontrolledChecked(restored);
        }
      });
    };
    input.ownerDocument.addEventListener("reset", reset);
    return () => input.ownerDocument.removeEventListener("reset", reset);
  }, [currentChecked, defaultChecked, isControlled]);

  const wrapperClasses = clsx(
    styles.wrapper,
    styles[`size-${size}`],
    variant === "thin" && styles["variant-thin"],
    styles[`color-${color}`],
    disabled && styles.disabled,
    readOnly && styles.readOnly,
    className,
    classNames?.root,
  );
  const hasLabel = label != null && label !== false && label !== "";
  const labelEl = hasLabel ? (
    <label id={labelId} htmlFor={controlId} className={clsx(styles.label, classNames?.label)}>
      {label}
    </label>
  ) : null;

  return (
    <span className={wrapperClasses} dir={dir} style={style}>
      {labelPosition === "start" ? labelEl : null}
      <BaseSwitch.Root
        nativeButton
        render={<button type="button" />}
        ref={ref}
        inputRef={inputRef}
        id={controlId}
        name={name}
        form={form}
        value={value}
        uncheckedValue={uncheckedValue}
        checked={currentChecked}
        onCheckedChange={(next) => {
          if (disabled || readOnly) return;
          if (!isControlled) setUncontrolledChecked(next);
          onCheckedChange?.(next);
        }}
        disabled={disabled}
        readOnly={readOnly}
        required={required && !readOnly}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy ?? (!ariaLabel && hasLabel ? labelId : undefined)}
        aria-describedby={ariaDescribedBy}
        aria-invalid={error || ariaInvalid || undefined}
        className={clsx(styles.root, classNames?.control)}
      >
        <BaseSwitch.Thumb className={clsx(styles.thumb, classNames?.thumb)} />
      </BaseSwitch.Root>
      {labelPosition !== "start" ? labelEl : null}
    </span>
  );
}
