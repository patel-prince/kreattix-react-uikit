import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import clsx from "clsx";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type Ref,
} from "react";
import { mergeRefs } from "../../utils/refs";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Checkbox.module.css";

export type CheckboxSize = "sm" | "md" | "lg";
export type CheckboxColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";
export type CheckboxRadius = "none" | "sm" | "md" | "full";

export interface CheckboxClassNames {
  root?: string;
  control?: string;
  indicator?: string;
  label?: string;
}

export interface CheckboxOwnProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  size?: CheckboxSize;
  color?: CheckboxColor;
  radius?: CheckboxRadius;
  label?: ReactNode;
  error?: boolean;
  className?: string;
  classNames?: CheckboxClassNames;
  "aria-label"?: string;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  form?: string;
  inputRef?: Ref<HTMLInputElement>;
  ref?: Ref<HTMLElement>;
}

export type CheckboxProps = CheckboxOwnProps &
  Omit<
    ComponentProps<"span">,
    | keyof CheckboxOwnProps
    | "children"
    | "onChange"
    | "role"
    | "aria-checked"
    | "aria-disabled"
    | "aria-readonly"
    | "aria-required"
  >;

export function Checkbox(rawProps: CheckboxProps) {
  const {
    checked,
    defaultChecked,
    onCheckedChange,
    indeterminate,
    disabled,
    size,
    color,
    radius,
    label,
    error,
    className,
    classNames,
    "aria-label": ariaLabel,
    "aria-invalid": ariaInvalid,
    readOnly,
    inputRef,
    ref,
    dir,
    ...controlProps
  } = useComponentProps("Checkbox", rawProps, {
    size: "md",
    color: "primary",
    radius: "sm",
    indeterminate: false,
    disabled: false,
    error: false,
  });

  // Base UI owns native input activation; this wrapper owns uncontrolled state
  // so native form reset also restores the visible custom checkbox.
  const input = useRef<HTMLInputElement>(null);
  const mergedInputRef = useMemo(() => mergeRefs(input, inputRef), [inputRef]);
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked ?? false);
  const currentChecked = checked ?? uncontrolledChecked;
  useEffect(() => {
    const node = input.current;
    if (!node) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      if (event.target !== node.form) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (event.defaultPrevented) return;
        const next = checked ?? defaultChecked ?? false;
        if (checked === undefined) setUncontrolledChecked(next);
        node.checked = next;
        node.indeterminate = indeterminate;
      }, 0);
    };
    node.ownerDocument.addEventListener("reset", reset, true);
    return () => {
      clearTimeout(timer);
      node.ownerDocument.removeEventListener("reset", reset, true);
    };
  }, [checked, defaultChecked, indeterminate]);

  const wrapperClasses = clsx(
    styles.wrapper,
    size && styles[`size-${size}`],
    color && styles[`color-${color}`],
    radius && styles[`radius-${radius}`],
    disabled && styles.disabled,
    readOnly && styles.readOnly,
    className,
    classNames?.root,
  );

  return (
    <label className={wrapperClasses} dir={dir}>
      <BaseCheckbox.Root
        {...controlProps}
        ref={ref}
        inputRef={mergedInputRef}
        checked={currentChecked}
        onCheckedChange={(val) => {
          if (checked === undefined) setUncontrolledChecked(val);
          onCheckedChange?.(val);
        }}
        readOnly={readOnly}
        indeterminate={indeterminate}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={error || ariaInvalid || undefined}
        className={clsx(styles.root, error && styles.error, classNames?.control)}
      >
        <BaseCheckbox.Indicator className={clsx(styles.indicator, classNames?.indicator)}>
          {indeterminate ? (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 12H20" />
            </svg>
          ) : (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12L10 17 19 7" />
            </svg>
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {label ? <span className={clsx(styles.label, classNames?.label)}>{label}</span> : null}
    </label>
  );
}
