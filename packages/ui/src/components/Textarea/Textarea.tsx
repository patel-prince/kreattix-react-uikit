import clsx from "clsx";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useComponentProps } from "../ThemeProvider";
import { mergeRefs } from "../../utils/refs";
import {
  clearAutoSize,
  resizeTextarea,
  resolveAutoSizeRows,
  type TextareaAutoSizeConfig,
} from "./textareaAutosize";
import styles from "./Textarea.module.css";

export type TextareaVariant = "outline" | "filled" | "ghost";
export type TextareaSize = "sm" | "md" | "lg";
export type TextareaRadius = "none" | "sm" | "md" | "lg";
export type TextareaResize = "none" | "vertical" | "horizontal" | "both";
export type TextareaPart = "root" | "textarea" | "count" | "clearBtn";
export type TextareaClassNames = Partial<Record<TextareaPart, string>>;
export type TextareaStyles = Partial<Record<TextareaPart, CSSProperties>>;

export interface TextareaOwnProps {
  variant?: TextareaVariant;
  size?: TextareaSize;
  radius?: TextareaRadius;
  resize?: TextareaResize;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
  /** Show the current character count and the native maxLength when set. */
  showCount?: boolean;
  /** Customize the accessible count content when showCount is enabled. */
  countFormatter?: (count: number, maxLength?: number) => ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  classNames?: TextareaClassNames;
  styles?: TextareaStyles;
  /** Grow or shrink with content; optional row bounds. Supersedes manual resize. */
  autoSize?: boolean | TextareaAutoSizeConfig;
}

export type TextareaProps = TextareaOwnProps &
  Omit<ComponentProps<"textarea">, keyof TextareaOwnProps>;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Native textarea values normalize CRLF and CR to LF, and maxLength counts UTF-16 code units.
function countValue(value: TextareaProps["value"]) {
  return String(value ?? "").replace(/\r\n?/g, "\n").length;
}

export function Textarea(rawProps: TextareaProps) {
  const {
    variant,
    size,
    radius,
    resize,
    error,
    success,
    fullWidth,
    rows,
    className,
    classNames,
    style,
    styles: partStyles,
    showCount,
    countFormatter,
    clearable,
    onClear,
    disabled,
    readOnly,
    autoSize,
    value,
    defaultValue,
    maxLength,
    onChange,
    ref,
    ...props
  } = useComponentProps("Textarea", rawProps, {
    variant: "outline",
    size: "md",
    radius: "md",
    resize: "vertical",
    error: false,
    success: false,
    fullWidth: false,
    rows: 3,
    showCount: false,
    clearable: false,
    autoSize: false,
  });

  const autoSizing = Boolean(autoSize);
  const { minRows, maxRows } = resolveAutoSizeRows(autoSize, rows);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const setRefs = useMemo(() => mergeRefs(textareaRef, ref), [ref]);
  const isControlled = value !== undefined;
  const countId = useId();
  const [uncontrolledCount, setUncontrolledCount] = useState(() => countValue(defaultValue));
  const count = isControlled ? countValue(value) : uncontrolledCount;
  const tracksValue = Boolean(showCount || clearable);
  const canClear = clearable && !disabled && !readOnly;
  const showClear = canClear && count > 0;
  const hasWrapper = Boolean(showCount || canClear || classNames?.root || partStyles?.root);
  const limit = typeof maxLength === "number" && maxLength >= 0 ? maxLength : undefined;
  const measure = useCallback(() => {
    if (autoSizing && textareaRef.current) resizeTextarea(textareaRef.current, minRows, maxRows);
  }, [autoSizing, minRows, maxRows]);

  const syncGeometry = useCallback(() => {
    const field = fieldRef.current;
    const element = textareaRef.current;
    if (!canClear || !field || !element) return;
    // Anchor to the actual textarea, including after manual resize within a wider wrapper.
    const computed = element.ownerDocument.defaultView?.getComputedStyle(element);
    if (!computed) return;
    const px = (length: string) => parseFloat(length) || 0;
    const rtl = computed.direction === "rtl";
    const inlineEnd = rtl
      ? field.clientWidth - element.offsetLeft
      : element.offsetLeft + element.offsetWidth;
    field.style.setProperty("--kx-textarea-field-end", inlineEnd + "px");
    const lineHeight = px(computed.lineHeight) || px(computed.fontSize) * 1.5;
    const center =
      element.offsetTop + px(computed.borderTopWidth) + px(computed.paddingTop) + lineHeight / 2;
    const scrollbar = Math.max(
      0,
      element.offsetWidth -
        element.clientWidth -
        px(computed.borderLeftWidth) -
        px(computed.borderRightWidth),
    );
    const borderEnd = px(computed.borderInlineEndWidth);
    // Match the size's logical padding, while keeping the hit target clear of a native scrollbar.
    const inset = Math.max(borderEnd + px(computed.paddingInlineStart), borderEnd + scrollbar + 2);
    field.style.setProperty("--kx-textarea-clear-center", center + "px");
    field.style.setProperty("--kx-textarea-clear-inset", inset + "px");
  }, [canClear]);

  // The optional feedback reads the native value without replacing controlled or uncontrolled behavior.
  useIsomorphicLayoutEffect(() => {
    if (tracksValue && !isControlled && textareaRef.current)
      setUncontrolledCount(textareaRef.current.value.length);
  }, [tracksValue, isControlled, defaultValue]);

  useIsomorphicLayoutEffect(() => {
    // Also respond to changed text, typography, theme and consumer styles after a render.
    if (autoSizing) measure();
    else if (textareaRef.current) clearAutoSize(textareaRef.current);
    syncGeometry();
  });

  useEffect(() => {
    const element = textareaRef.current;
    if (!element || (!autoSizing && !canClear)) return;
    const view = element.ownerDocument.defaultView;
    let width = element.getBoundingClientRect().width;
    const observer = view?.ResizeObserver
      ? new view.ResizeObserver(() => {
          const nextWidth = element.getBoundingClientRect().width;
          // Ignore height-only ResizeObserver events emitted by our own sizing updates.
          if (nextWidth !== width) {
            width = nextWidth;
            measure();
          }
          syncGeometry();
        })
      : undefined;
    observer?.observe(element);
    const recalculate = () => {
      measure();
      syncGeometry();
    };
    view?.addEventListener("resize", recalculate);
    element.ownerDocument.fonts?.addEventListener("loadingdone", recalculate);
    return () => {
      observer?.disconnect();
      view?.removeEventListener("resize", recalculate);
      element.ownerDocument.fonts?.removeEventListener("loadingdone", recalculate);
    };
  }, [autoSizing, canClear, measure, syncGeometry]);

  useEffect(() => {
    const element = textareaRef.current;
    if (!element || isControlled || (!tracksValue && !autoSizing)) return;
    const view = element.ownerDocument.defaultView;
    if (!view) return;
    let resetTimer: number | undefined;
    const onReset = (event: Event) => {
      if (event.target !== element.form) return;
      if (resetTimer !== undefined) view.clearTimeout(resetTimer);
      // A user-activated native reset can finish after the event's microtask checkpoint.
      resetTimer = view.setTimeout(() => {
        if (textareaRef.current !== element) return;
        if (tracksValue) setUncontrolledCount(element.value.length);
        measure();
      }, 0);
    };
    element.ownerDocument.addEventListener("reset", onReset);
    return () => {
      element.ownerDocument.removeEventListener("reset", onReset);
      if (resetTimer !== undefined) view.clearTimeout(resetTimer);
    };
  }, [tracksValue, autoSizing, isControlled, measure]);

  const handleChange: ComponentProps<"textarea">["onChange"] = (event) => {
    if (!isControlled) {
      const nextCount = event.currentTarget.value.length;
      // A count update triggers the layout effect; avoid a second measurement on ordinary edits.
      if (tracksValue && nextCount !== uncontrolledCount) setUncontrolledCount(nextCount);
      else measure();
    }
    onChange?.(event);
  };

  const handleClear = () => {
    const element = textareaRef.current;
    if (!canClear || !element?.value || element.readOnly || element.matches(":disabled")) return;
    const view = element.ownerDocument.defaultView;
    if (!view) return;
    const setNativeValue = Object.getOwnPropertyDescriptor(
      view.HTMLTextAreaElement.prototype,
      "value",
    )?.set;
    if (!setNativeValue) return;
    // React and Form receive the ordinary onChange path; the controlled owner may reject clearing.
    setNativeValue.call(element, "");
    element.dispatchEvent(new view.Event("input", { bubbles: true }));
    onClear?.();
    element.focus();
  };

  const classes = clsx(
    styles.textarea,
    variant && styles[`variant-${variant}`],
    size && styles[`size-${size}`],
    radius && styles[`radius-${radius}`],
    autoSizing ? styles.autoSize : resize && styles[`resize-${resize}`],
    autoSizing && Number.isFinite(maxRows) && styles.autoSizeCapped,
    error && styles.error,
    !error && success && styles.success,
    fullWidth && styles.fullWidth,
    canClear && styles.withClear,
    className,
    classNames?.textarea,
  );

  return (
    <div
      ref={fieldRef}
      dir={props.dir}
      className={clsx(
        styles.field,
        hasWrapper && styles.fieldWithControls,
        hasWrapper && fullWidth && styles.fieldFullWidth,
        classNames?.root,
      )}
      style={partStyles?.root}
    >
      <textarea
        rows={autoSizing ? minRows : rows}
        className={classes}
        {...props}
        ref={setRefs}
        style={{ ...style, ...partStyles?.textarea }}
        disabled={disabled}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={handleChange}
        aria-describedby={
          showCount
            ? [props["aria-describedby"], countId].filter(Boolean).join(" ")
            : props["aria-describedby"]
        }
        aria-invalid={error || props["aria-invalid"] || undefined}
      />
      {showClear ? (
        <button
          type="button"
          aria-label="Clear textarea"
          className={clsx(styles.clearBtn, classNames?.clearBtn)}
          style={partStyles?.clearBtn}
          onClick={handleClear}
        >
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
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>
      ) : null}
      {showCount ? (
        <span
          id={countId}
          className={clsx(styles.count, classNames?.count)}
          style={partStyles?.count}
        >
          {countFormatter
            ? countFormatter(count, limit)
            : limit === undefined
              ? count
              : count + " / " + limit}
        </span>
      ) : null}
    </div>
  );
}
