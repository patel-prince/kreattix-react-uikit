import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import clsx from "clsx";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type Ref,
} from "react";
import { needsDarkForeground, relativeLuminance } from "../../utils/color";
import { mergeRefs } from "../../utils/refs";
import { useComponentProps, useTheme } from "../ThemeProvider";
import styles from "./Checkbox.module.css";

export type CheckboxSize = "sm" | "md" | "lg";
export type CheckboxColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";
export type CheckboxCheckColor = "default" | "auto" | "light" | "dark";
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
  checkColor?: CheckboxCheckColor;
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

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Checkbox(rawProps: CheckboxProps) {
  const {
    checked,
    defaultChecked,
    onCheckedChange,
    indeterminate,
    disabled,
    size,
    color,
    checkColor,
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
    checkColor: "default",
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
  const control = useRef<HTMLElement>(null);
  const mergedControlRef = useMemo(() => mergeRefs(control, ref), [ref]);
  const { theme, colors } = useTheme();

  // Modern browsers resolve the actual accent in CSS; older browsers use
  // computed checked paint and the shared luminance helper when requested.
  useIsomorphicLayoutEffect(() => {
    if (checkColor !== "auto" || (!currentChecked && !indeterminate)) return;
    const node = control.current;
    const view = node?.ownerDocument.defaultView;
    if (!node || !view) return;
    const customBackground = Boolean(
      controlProps.style?.background || controlProps.style?.backgroundColor,
    );
    if (view.CSS?.supports("color", "contrast-color(red)") && !customBackground) return;
    const resolve = () => {
      const luminance = relativeLuminance(view.getComputedStyle(node).backgroundColor);
      if (luminance !== null) {
        node.style.setProperty("--kx-cb-auto-fg", needsDarkForeground(luminance) ? "#000" : "#fff");
      }
    };
    resolve();
    node.addEventListener("transitionend", resolve);
    return () => {
      node.removeEventListener("transitionend", resolve);
      node.style.removeProperty("--kx-cb-auto-fg");
    };
  }, [checkColor, currentChecked, indeterminate, color, theme, colors, controlProps.style]);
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
        ref={mergedControlRef}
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
        className={clsx(
          styles.root,
          checkColor !== "default" && styles[`check-${checkColor}`],
          error && styles.error,
          classNames?.control,
        )}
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
