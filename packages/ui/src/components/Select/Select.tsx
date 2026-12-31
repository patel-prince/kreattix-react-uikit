import { Select as BaseSelect } from "@base-ui/react/select";
import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import styles from "./Select.module.css";

export type SelectVariant = "outline" | "filled" | "ghost";
export type SelectSize = "sm" | "md" | "lg";
export type SelectRadius = "none" | "sm" | "md" | "lg";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** Optional decorative option icon. */
  icon?: ReactNode;
}

export interface SelectOptionGroup {
  label: string;
  options: readonly SelectOption[];
}

export type SelectOptionEntry = SelectOption | SelectOptionGroup;

export interface SelectClassNames {
  trigger?: string;
  value?: string;
  popup?: string;
  item?: string;
}

export interface SelectCommonProps {
  options: readonly SelectOptionEntry[];
  /** Render noninteractive option content; the string label remains accessible and searchable. */
  renderOption?: (option: SelectOption) => ReactNode;
  /** A separate clear control, available for nonempty, editable selections. */
  clearable?: boolean;
  /** Invoked when the user activates the clear control. */
  onClear?: () => void;
  placeholder?: string;
  variant?: SelectVariant;
  size?: SelectSize;
  radius?: SelectRadius;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  /** Name of the native form field. */
  name?: string;
  /** ID of a form associated with the select. */
  form?: string;
  autoComplete?: string;
  id?: string;
  dir?: ComponentPropsWithRef<"button">["dir"];
  className?: string;
  classNames?: SelectClassNames;
  style?: CSSProperties;
  ref?: ComponentPropsWithRef<"button">["ref"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentPropsWithRef<"button">["aria-invalid"];
}

export type SelectSingleProps = SelectCommonProps & {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
} & (
    | { clearable?: false; onValueChange?: (value: string) => void }
    | { clearable: boolean; onValueChange?: (value: string | null) => void }
  );

export interface SelectMultipleProps extends SelectCommonProps {
  multiple: true;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** Maximum selected labels displayed before a remaining-count summary. Defaults to 1. */
  maxVisibleValues?: number;
  /** Minimum selection count for validity; allows editing below the minimum. */
  minSelectedValues?: number;
  /** Maximum selected values; unselected options are unavailable at the cap. */
  maxSelectedValues?: number;
}

export type SelectOwnProps = SelectSingleProps | SelectMultipleProps;
export type SelectProps = SelectOwnProps;

const defaults = {
  placeholder: "Select...",
  variant: "outline",
  size: "md",
  radius: "md",
  error: false,
  success: false,
  disabled: false,
  readOnly: false,
  required: false,
  fullWidth: false,
  clearable: false,
} satisfies Partial<SelectCommonProps>;

type ResolvedSelectProps = SelectProps & Required<Pick<SelectCommonProps, keyof typeof defaults>>;
type Selection = string | readonly string[] | null;
const EMPTY_SELECTION: readonly string[] = [];
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function normalizeLimit(value: number | undefined): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.floor(value))
    : undefined;
}

function isGroup(entry: SelectOptionEntry): entry is SelectOptionGroup {
  return "options" in entry;
}

function isArraySelection(selection: Selection | undefined): selection is readonly string[] {
  return Array.isArray(selection);
}

function normalizeSelection(selection: Selection | undefined, multiple: boolean): Selection {
  return multiple
    ? isArraySelection(selection)
      ? selection
      : EMPTY_SELECTION
    : typeof selection === "string"
      ? selection
      : null;
}

function SelectIcon({ kind = "chevron" }: { kind?: "chevron" | "check" | "clear" }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={
          kind === "check"
            ? "M5 12L10 17 19 7"
            : kind === "clear"
              ? "M6 6L18 18M18 6L6 18"
              : "M6 9L12 15 18 9"
        }
      />
    </svg>
  );
}

export function Select(rawProps: SelectProps) {
  const resolved = useComponentProps("Select", rawProps, defaults) as ResolvedSelectProps;
  const {
    options,
    renderOption,
    clearable,
    onClear,
    multiple,
    value,
    defaultValue,
    placeholder,
    variant,
    size,
    radius,
    error,
    success,
    disabled,
    readOnly,
    required,
    fullWidth,
    name,
    form,
    autoComplete,
    id,
    dir,
    ref,
    className,
    classNames,
    style,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
  } = resolved;
  const isMultiple = multiple === true;
  const portalContainer = usePortalContainer();
  const flatOptions = useMemo(
    () => options.flatMap((entry) => (isGroup(entry) ? entry.options : [entry])),
    [options],
  );
  const labels = useMemo(
    () => new Map(flatOptions.map((option) => [option.value, option.label])),
    [flatOptions],
  );
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<Selection>(() =>
    normalizeSelection(defaultValue, isMultiple),
  );
  const currentValue = normalizeSelection(isControlled ? value : uncontrolledValue, isMultiple);
  const selectedValues = isArraySelection(currentValue)
    ? currentValue
    : currentValue
      ? [currentValue]
      : [];
  const selectedLabels = selectedValues.map((selected) => labels.get(selected) ?? selected);
  const maxVisible =
    resolved.multiple &&
    typeof resolved.maxVisibleValues === "number" &&
    Number.isFinite(resolved.maxVisibleValues)
      ? Math.max(0, Math.floor(resolved.maxVisibleValues))
      : 1;
  const visibleLabels = selectedLabels.slice(0, maxVisible);
  const remaining = selectedLabels.length - visibleLabels.length;
  const summary =
    maxVisible === 0
      ? selectedLabels.length + " selected"
      : visibleLabels.join(", ") + (remaining > 0 ? " +" + remaining : "");
  const maxSelected = resolved.multiple ? normalizeLimit(resolved.maxSelectedValues) : undefined;
  const requestedMin = resolved.multiple ? (normalizeLimit(resolved.minSelectedValues) ?? 0) : 0;
  const minSelected =
    maxSelected === undefined ? requestedMin : Math.min(requestedMin, maxSelected);
  const atCapacity = maxSelected !== undefined && selectedValues.length >= maxSelected;
  const limitMessage =
    !disabled && isMultiple
      ? selectedValues.length < minSelected
        ? "Select at least " + minSelected + " options."
        : maxSelected !== undefined && selectedValues.length > maxSelected
          ? "Select at most " + maxSelected + " options."
          : ""
      : "";
  const limitId = useId() + "-selection-limit";
  const describedBy = [ariaDescribedBy, limitMessage ? limitId : undefined]
    .filter(Boolean)
    .join(" ");
  useIsomorphicLayoutEffect(() => {
    const input = inputRef.current;
    if (!input || (minSelected === 0 && maxSelected === undefined)) return;
    input.setCustomValidity(disabled || readOnly ? "" : limitMessage);
    return () => input.setCustomValidity("");
  }, [limitMessage, disabled, readOnly, minSelected, maxSelected]);
  const hasClear = clearable && selectedValues.length > 0 && !disabled && !readOnly;

  // Base UI handles native serialization; synchronize the uncontrolled selected
  // label on native form reset without notifying the owner or editing controlled values.
  useEffect(() => {
    const input = inputRef.current;
    if (!input || isControlled) return;
    const reset = (event: Event) => {
      if (event.target !== input.form) return;
      queueMicrotask(() => {
        if (inputRef.current === input && !event.defaultPrevented) {
          setUncontrolledValue(normalizeSelection(defaultValue, isMultiple));
        }
      });
    };
    input.ownerDocument.addEventListener("reset", reset);
    return () => input.ownerDocument.removeEventListener("reset", reset);
  }, [defaultValue, isControlled, isMultiple]);

  // Portal descendants do not inherit a local dir ancestor. Read the trigger
  // direction on opening unless the consumer explicitly supplies one.
  const [popupDirection, setPopupDirection] = useState<"ltr" | "rtl" | undefined>();
  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      if (typeof ref === "function") {
        const cleanup = ref(node);
        if (typeof cleanup === "function") {
          return () => {
            triggerRef.current = null;
            cleanup();
          };
        }
      } else if (ref) ref.current = node;
    },
    [ref],
  );

  function handleValueChange(next: string | string[] | null) {
    if (disabled || readOnly) return;
    if (
      isMultiple &&
      maxSelected !== undefined &&
      Array.isArray(next) &&
      next.length > maxSelected &&
      next.some((item) => !selectedValues.includes(item))
    )
      return;
    if (!isControlled) setUncontrolledValue(next);
    if (resolved.multiple && Array.isArray(next)) resolved.onValueChange?.(next);
    else if (!resolved.multiple && typeof next === "string") resolved.onValueChange?.(next);
    else if (!resolved.multiple && resolved.clearable && next === null)
      resolved.onValueChange?.(null);
  }

  function handleClear() {
    if (!hasClear) return;
    if (!isControlled) setUncontrolledValue(isMultiple ? [] : null);
    if (resolved.multiple) resolved.onValueChange?.([]);
    else if (resolved.clearable) resolved.onValueChange?.(null);
    onClear?.();
    triggerRef.current?.focus();
  }

  const triggerClasses = clsx(
    styles.trigger,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`radius-${radius}`],
    (error || limitMessage) && styles.error,
    !error && !limitMessage && success && styles.success,
    fullWidth && styles.fullWidth,
    hasClear && styles.hasClear,
    className,
    classNames?.trigger,
  );

  const renderItem = (option: SelectOption) => (
    <BaseSelect.Item
      key={option.value}
      value={option.value}
      label={option.label}
      aria-label={renderOption ? undefined : option.label}
      disabled={
        option.disabled || (isMultiple && atCapacity && !selectedValues.includes(option.value))
      }
      className={clsx(styles.item, classNames?.item)}
    >
      <div className={styles.optionContent}>
        {option.icon != null ? (
          <span className={styles.optionIcon} aria-hidden="true">
            {option.icon}
          </span>
        ) : null}
        <BaseSelect.ItemText className={styles.itemText}>
          {renderOption ? (
            <>
              <span className={styles.srOnly}>{option.label}</span>
              {renderOption(option)}
            </>
          ) : (
            option.label
          )}
        </BaseSelect.ItemText>
      </div>
      <BaseSelect.ItemIndicator className={styles.indicator}>
        <SelectIcon kind="check" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );

  return (
    <BaseSelect.Root<string, boolean>
      items={flatOptions}
      multiple={isMultiple}
      value={currentValue}
      onValueChange={handleValueChange}
      onOpenChange={(open) => {
        const trigger = triggerRef.current;
        if (open && trigger) {
          const direction = trigger.ownerDocument.defaultView?.getComputedStyle(trigger).direction;
          setPopupDirection(direction === "rtl" ? "rtl" : "ltr");
        }
      }}
      inputRef={inputRef}
      name={name}
      form={form}
      autoComplete={autoComplete}
      id={id}
      required={required || minSelected > 0}
      readOnly={readOnly}
      disabled={disabled}
    >
      <div
        className={clsx(
          styles.field,
          limitMessage && styles.fieldWithFeedback,
          limitMessage && fullWidth && styles.fullWidth,
        )}
        dir={dir}
      >
        <div
          className={clsx(
            styles.control,
            hasClear && styles.controlWithClear,
            hasClear && fullWidth && styles.fullWidth,
          )}
          dir={dir}
          data-size={hasClear ? size : undefined}
        >
          <BaseSelect.Trigger
            ref={setTriggerRef}
            className={triggerClasses}
            style={style}
            dir={dir}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={describedBy || undefined}
            aria-invalid={error || Boolean(limitMessage) || ariaInvalid || undefined}
          >
            <BaseSelect.Value
              className={clsx(styles.value, classNames?.value)}
              placeholder={placeholder}
              title={
                isMultiple && selectedLabels.length > 0 ? selectedLabels.join(", ") : undefined
              }
            >
              {isMultiple && selectedLabels.length > 0 ? (
                remaining > 0 ? (
                  <>
                    <span aria-hidden="true">{summary}</span>
                    <span className={styles.srOnly}>{selectedLabels.join(", ")}</span>
                  </>
                ) : (
                  summary
                )
              ) : undefined}
            </BaseSelect.Value>
            <BaseSelect.Icon className={styles.icon}>
              <SelectIcon />
            </BaseSelect.Icon>
          </BaseSelect.Trigger>
          {hasClear ? (
            <button
              type="button"
              aria-label="Clear selection"
              className={styles.clearButton}
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleClear}
            >
              <SelectIcon kind="clear" />
            </button>
          ) : null}
        </div>
        {limitMessage ? (
          <span id={limitId} role="status" className={styles.limitMessage}>
            {limitMessage}
          </span>
        ) : null}
      </div>

      <BaseSelect.Portal container={portalContainer ?? undefined}>
        <BaseSelect.Positioner
          className={styles.positioner}
          sideOffset={4}
          align="start"
          alignItemWithTrigger={false}
          dir={popupDirection ?? dir}
        >
          <BaseSelect.Popup className={clsx(styles.popup, classNames?.popup)}>
            {options.map((entry, index) =>
              isGroup(entry) ? (
                <BaseSelect.Group key={"group-" + index} className={styles.group}>
                  <BaseSelect.GroupLabel className={styles.groupLabel}>
                    {entry.label}
                  </BaseSelect.GroupLabel>
                  {entry.options.map(renderItem)}
                </BaseSelect.Group>
              ) : (
                renderItem(entry)
              ),
            )}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
