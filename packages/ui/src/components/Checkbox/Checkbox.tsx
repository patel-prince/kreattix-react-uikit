import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import clsx from "clsx";
import type { ReactNode } from "react";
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
}

export type CheckboxProps = CheckboxOwnProps;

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
  } = useComponentProps("Checkbox", rawProps, {
    size: "md",
    color: "primary",
    radius: "sm",
    indeterminate: false,
    disabled: false,
    error: false,
  });

  const wrapperClasses = clsx(
    styles.wrapper,
    size && styles[`size-${size}`],
    color && styles[`color-${color}`],
    radius && styles[`radius-${radius}`],
    disabled && styles.disabled,
    className,
    classNames?.root,
  );

  return (
    <label className={wrapperClasses}>
      <BaseCheckbox.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(val) => onCheckedChange?.(val)}
        indeterminate={indeterminate}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={error || undefined}
        className={clsx(styles.root, error && styles.error, classNames?.control)}
      >
        <BaseCheckbox.Indicator className={clsx(styles.indicator, classNames?.indicator)}>
          {indeterminate ? (
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
            </svg>
          ) : (
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {label ? <span className={clsx(styles.label, classNames?.label)}>{label}</span> : null}
    </label>
  );
}
