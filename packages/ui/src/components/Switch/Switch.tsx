import { Switch as BaseSwitch } from "@base-ui/react/switch";
import clsx from "clsx";
import type { ReactNode } from "react";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Switch.module.css";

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
  size?: SwitchSize;
  color?: SwitchColor;
  label?: ReactNode;
  labelPosition?: SwitchLabelPosition;
  className?: string;
  classNames?: SwitchClassNames;
  "aria-label"?: string;
}

export type SwitchProps = SwitchOwnProps;

export function Switch(rawProps: SwitchProps) {
  const {
    checked,
    defaultChecked,
    onCheckedChange,
    disabled,
    size,
    color,
    label,
    labelPosition,
    className,
    classNames,
    "aria-label": ariaLabel,
  } = useComponentProps("Switch", rawProps, {
    size: "md",
    color: "primary",
    labelPosition: "end",
    disabled: false,
  });

  const wrapperClasses = clsx(
    styles.wrapper,
    size && styles[`size-${size}`],
    color && styles[`color-${color}`],
    disabled && styles.disabled,
    className,
    classNames?.root,
  );

  const labelEl = label ? (
    <span className={clsx(styles.label, classNames?.label)}>{label}</span>
  ) : null;

  return (
    <label className={wrapperClasses}>
      {labelPosition === "start" ? labelEl : null}
      <BaseSwitch.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(val) => onCheckedChange?.(val)}
        disabled={disabled}
        aria-label={ariaLabel}
        className={clsx(styles.root, classNames?.control)}
      >
        <BaseSwitch.Thumb className={clsx(styles.thumb, classNames?.thumb)} />
      </BaseSwitch.Root>
      {labelPosition !== "start" ? labelEl : null}
    </label>
  );
}
