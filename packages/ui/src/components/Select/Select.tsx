import { Select as BaseSelect } from "@base-ui/react/select";
import clsx from "clsx";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import styles from "./Select.module.css";

export type SelectVariant = "outline" | "filled" | "ghost";
export type SelectSize = "sm" | "md" | "lg";
export type SelectRadius = "none" | "sm" | "md" | "lg";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectClassNames {
  trigger?: string;
  value?: string;
  popup?: string;
  item?: string;
}

export interface SelectOwnProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  variant?: SelectVariant;
  size?: SelectSize;
  radius?: SelectRadius;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  classNames?: SelectClassNames;
  "aria-label"?: string;
}

export type SelectProps = SelectOwnProps;

export function Select(rawProps: SelectProps) {
  const {
    options,
    value,
    defaultValue,
    onValueChange,
    placeholder,
    variant,
    size,
    radius,
    error,
    success,
    disabled,
    fullWidth,
    className,
    classNames,
    "aria-label": ariaLabel,
  } = useComponentProps("Select", rawProps, {
    placeholder: "Select...",
    variant: "outline",
    size: "md",
    radius: "md",
    error: false,
    success: false,
    disabled: false,
    fullWidth: false,
  });
  const portalContainer = usePortalContainer();

  const triggerClasses = clsx(
    styles.trigger,
    variant && styles[`variant-${variant}`],
    size && styles[`size-${size}`],
    radius && styles[`radius-${radius}`],
    error && styles.error,
    !error && success && styles.success,
    fullWidth && styles.fullWidth,
    className,
    classNames?.trigger,
  );

  return (
    <BaseSelect.Root
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(val) => {
        if (val !== null) onValueChange?.(val);
      }}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        className={triggerClasses}
        aria-label={ariaLabel}
        aria-invalid={error || undefined}
      >
        <BaseSelect.Value
          className={clsx(styles.value, classNames?.value)}
          placeholder={placeholder}
        />
        <BaseSelect.Icon className={styles.icon}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal container={portalContainer ?? undefined}>
        <BaseSelect.Positioner className={styles.positioner} sideOffset={4}>
          <BaseSelect.Popup className={clsx(styles.popup, classNames?.popup)}>
            {options.map((opt) => (
              <BaseSelect.Item
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className={clsx(styles.item, classNames?.item)}
              >
                <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator>✓</BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
