import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties, JSX, MouseEvent, ReactNode, Ref } from "react";
import { Spinner } from "../Spinner";
import { useComponentProps, useTheme } from "../ThemeProvider";
import { resolveAutoForegrounds } from "./buttonContrast";
import styles from "./Button.module.css";

export type ButtonVariant = "solid" | "outline" | "ghost" | "soft" | "dashed" | "link";
export type ButtonPresetColor =
  | "red"
  | "volcano"
  | "orange"
  | "amber"
  | "gold"
  | "yellow"
  | "lime"
  | "green"
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "geekblue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "magenta"
  | "pink"
  | "rose";
export type ButtonColor =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "inverse"
  | ButtonPresetColor;
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonTextColor = "default" | "auto" | "light" | "dark";
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";
export type ButtonShape = "default" | "round" | "circle";
export type ButtonIconPosition = "start" | "end";
export type ButtonPart = "root" | "icon" | "spinner" | "loadingIcon" | "loadingText" | "ripple";

export interface ButtonLoadingConfig {
  /** Show the loading state after this many milliseconds. The button is disabled at once. */
  delay?: number;
  icon?: ReactNode;
  text?: ReactNode;
}

export interface ButtonOwnProps {
  variant?: ButtonVariant;
  /** Selected accent. Inverse means black in light theme and white in dark theme. */
  color?: ButtonColor;
  size?: ButtonSize;
  /** Solid foreground: default follows theme (white in light, black in dark); auto adapts contrast. */
  textColor?: ButtonTextColor;
  radius?: ButtonRadius;
  shape?: ButtonShape;
  /** Shortcut for color="danger". */
  danger?: boolean;
  loading?: boolean | ButtonLoadingConfig;
  loadingIcon?: ReactNode;
  loadingText?: ReactNode;
  fullWidth?: boolean;
  /** Fit the button to its parent width. Alias for `fullWidth`. */
  block?: boolean;
  /** Insert a space between two Chinese characters. The default is true. */
  autoInsertSpace?: boolean;
  /** Show a ripple on click. The default is true. */
  ripple?: boolean;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  classNames?: Partial<Record<ButtonPart, string>>;
  styles?: Partial<Record<ButtonPart, CSSProperties>>;
  /** Render a link with this URL instead of a button. */
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  referrerPolicy?: ComponentPropsWithRef<"a">["referrerPolicy"];
}

export type ButtonProps = ButtonOwnProps &
  Omit<ComponentPropsWithRef<typeof BaseButton>, keyof ButtonOwnProps | "color">;

export type ButtonLinkProps = ButtonOwnProps &
  Omit<
    ComponentPropsWithRef<"a">,
    keyof ButtonOwnProps | "color" | "type" | "className" | "style"
  > &
  Pick<ButtonProps, "className" | "style" | "disabled" | "focusableWhenDisabled"> & {
    href: string;
  };

function connectRef<T extends HTMLElement>(
  root: { current: HTMLElement | null },
  ref: Ref<T> | undefined,
  node: T | null,
) {
  root.current = node;
  if (typeof ref === "function") {
    const cleanup = ref(node);
    if (typeof cleanup === "function")
      return () => {
        root.current = null;
        cleanup();
      };
  } else if (ref) ref.current = node;
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const TWO_CJK_CHARS = /^[\u4e00-\u9fa5]{2}$/;
// Match the ripple CSS: calc(2.5 * var(--kx-duration-normal, 200ms)).
const RIPPLE_DURATION_MULTIPLIER = 2.5;
const RIPPLE_FALLBACK_MS = 200;

function parseDurationMs(value: string): number | null {
  const match = /^([\d.]+)(ms|s)$/i.exec(value.trim());
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount) || amount < 0) return null;
  return match[2].toLowerCase() === "s" ? amount * 1000 : amount;
}

function formatLabel(children: ReactNode, enabled: boolean): ReactNode {
  if (!enabled || typeof children !== "string" || !TWO_CJK_CHARS.test(children)) return children;
  return `${children[0]} ${children[1]}`;
}

function useDelayedLoading(loading: boolean, delay: number) {
  const [visible, setVisible] = useState(loading && delay <= 0);

  useEffect(() => {
    if (!loading) {
      setVisible(false);
      return;
    }
    if (delay <= 0) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [loading, delay]);

  return loading && (delay <= 0 || visible);
}

export function Button(rawProps: ButtonLinkProps): JSX.Element;
export function Button(rawProps: ButtonProps): JSX.Element;
export function Button(rawProps: ButtonProps | ButtonLinkProps) {
  const {
    variant,
    color,
    size,
    textColor,
    radius,
    shape,
    danger,
    loading,
    loadingIcon,
    loadingText,
    fullWidth,
    block,
    autoInsertSpace,
    ripple,
    icon,
    iconPosition,
    classNames,
    styles: partStyles,
    href,
    target,
    rel,
    download,
    referrerPolicy,
    disabled,
    className,
    style,
    children,
    ref,
    onClick,
    type,
    render,
    nativeButton,
    focusableWhenDisabled,
    onAuxClick,
    ...props
  } = useComponentProps("Button", rawProps as ButtonProps, {
    variant: "solid",
    color: "primary",
    size: "md",
    textColor: "default",
    radius: "md",
    shape: "default",
    iconPosition: "start",
    loading: false,
    fullWidth: false,
    block: false,
    autoInsertSpace: true,
    ripple: true,
  });

  const { theme, colors, components } = useTheme();
  const effectiveColor = danger ? "danger" : color;
  const hasExplicitRadius =
    rawProps.radius !== undefined || components?.Button?.defaultProps?.radius !== undefined;

  const loadingConfig = typeof loading === "object" && loading !== null ? loading : undefined;
  const isLoading = loading === true || loadingConfig !== undefined;
  const showSpinner = useDelayedLoading(isLoading, loadingConfig?.delay ?? 0);
  const resolvedLoadingIcon = loadingConfig?.icon ?? loadingIcon;
  const resolvedLoadingText = loadingConfig?.text ?? loadingText;
  const isDisabled = Boolean(disabled) || isLoading;
  const isFullWidth = Boolean(fullWidth || block);

  const rootRef = useRef<HTMLElement | null>(null);
  const buttonRef = useCallback(
    (node: HTMLElement | null) => connectRef(rootRef, ref, node),
    [ref],
  );
  const nativeAnchorRef = (rawProps as ButtonLinkProps).ref;
  const anchorRef = useCallback(
    (node: HTMLAnchorElement | null) => connectRef(rootRef, nativeAnchorRef, node),
    [nativeAnchorRef],
  );

  // Compute both surface states once per relevant prop/theme change, not on every hover.
  // CSS provides a deterministic built-in palette fallback for SSR and first paint.
  const solidNeedsContrast = variant === "solid";
  const adaptiveText = textColor === "auto";
  const [foregrounds, setForegrounds] = useState<{
    rest: string | null;
    hover: string | null;
  } | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!solidNeedsContrast || !adaptiveText) {
      setForegrounds((previous) => (previous === null ? previous : null));
      return;
    }
    const element = rootRef.current;
    if (!element) return;
    const { rest, hover } = resolveAutoForegrounds(element);
    setForegrounds((previous) =>
      previous?.rest === rest && previous.hover === hover ? previous : { rest, hover },
    );
  }, [
    solidNeedsContrast,
    adaptiveText,
    isDisabled,
    href,
    render,
    nativeButton,
    effectiveColor,
    theme,
    colors?.primary,
    colors?.success,
    colors?.warning,
    colors?.danger,
    colors?.info,
    className,
    classNames?.root,
    partStyles?.root,
    style,
  ]);

  const [rippleState, setRippleState] = useState<{
    key: number;
    x: number;
    y: number;
    size: number;
  } | null>(null);
  const rippleKey = useRef(0);
  const rippleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!rippleState) return;
    const element = rippleRef.current;
    const token = element
      ? window.getComputedStyle(element).getPropertyValue("--kx-duration-normal")
      : "";
    const duration = (parseDurationMs(token) ?? RIPPLE_FALLBACK_MS) * RIPPLE_DURATION_MULTIPLIER;
    const timer = window.setTimeout(() => setRippleState(null), duration);
    return () => window.clearTimeout(timer);
  }, [rippleState]);

  const showRipple = (event: MouseEvent<HTMLElement>) => {
    if (!ripple || isDisabled || variant === "link") return;
    const element = rootRef.current;
    if (!element) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const keyboardClick = event.detail === 0;
    const x = keyboardClick ? rect.width / 2 : event.clientX - rect.left;
    const y = keyboardClick ? rect.height / 2 : event.clientY - rect.top;
    const size = Math.max(x, rect.width - x, y, rect.height - y) * 2;
    rippleKey.current += 1;
    setRippleState({ key: rippleKey.current, x, y, size });
  };

  const rippleNode = rippleState ? (
    <span
      key={rippleState.key}
      ref={rippleRef}
      className={clsx(styles.ripple, classNames?.ripple)}
      style={{
        left: rippleState.x,
        top: rippleState.y,
        width: rippleState.size,
        height: rippleState.size,
        ...partStyles?.ripple,
      }}
      aria-hidden="true"
      onAnimationEnd={() => setRippleState(null)}
    />
  ) : null;

  const baseClasses = clsx(
    styles.button,
    styles[size],
    styles[`variant-${variant}`],
    styles[`color-${effectiveColor}`],
    hasExplicitRadius && styles[`radius-${radius}`],
    shape !== "default" && styles[`shape-${shape}`],
    isFullWidth && styles.fullWidth,
    classNames?.root,
  );
  const resolveClassName = (state: BaseButton.State) =>
    clsx(baseClasses, typeof className === "function" ? className(state) : className);
  const classes =
    typeof className === "function" ? resolveClassName : resolveClassName({ disabled: isDisabled });

  const forcedOn =
    variant === "solid" && !adaptiveText
      ? textColor === "light" || (textColor === "default" && theme === "light")
        ? "#ffffff"
        : "#000000"
      : null;
  const inlineOn = forcedOn ?? (solidNeedsContrast && adaptiveText ? foregrounds?.rest : null);
  const inlineHover = forcedOn ?? (solidNeedsContrast && adaptiveText ? foregrounds?.hover : null);

  const resolveStyle = (state: BaseButton.State): CSSProperties | undefined => {
    const userStyle = typeof style === "function" ? style(state) : style;
    const inverse = effectiveColor === "inverse";
    if (!userStyle && !partStyles?.root && !inlineOn && !inlineHover && !inverse) return undefined;
    return {
      ...userStyle,
      ...partStyles?.root,
      ...(inlineOn ? { "--kx-btn-on": inlineOn } : null),
      ...(inlineHover ? { "--kx-btn-on-hover": inlineHover } : null),
      ...(inverse
        ? {
            "--kx-btn-inverse-accent": theme === "dark" ? "#ffffff" : "#000000",
            "--kx-btn-inverse-on": theme === "dark" ? "#000000" : "#ffffff",
          }
        : null),
    } as CSSProperties;
  };
  const mergedStyle =
    typeof style === "function" ? resolveStyle : resolveStyle({ disabled: isDisabled });

  const renderIcon = (position: ButtonIconPosition) =>
    !showSpinner && icon && iconPosition === position ? (
      <span
        className={clsx(styles.icon, classNames?.icon)}
        style={partStyles?.icon}
        aria-hidden="true"
      >
        {icon}
      </span>
    ) : null;

  const content = (
    <>
      {showSpinner &&
        (resolvedLoadingIcon ? (
          <span
            className={clsx(styles.loadingIcon, classNames?.loadingIcon)}
            style={partStyles?.loadingIcon}
            aria-hidden="true"
          >
            {resolvedLoadingIcon}
          </span>
        ) : (
          <Spinner
            variant="ring"
            size="xs"
            color="current"
            className={clsx(styles.spinner, classNames?.spinner)}
            style={partStyles?.spinner}
            role="presentation"
            aria-label=""
            aria-hidden="true"
          />
        ))}
      {renderIcon("start")}
      {showSpinner && resolvedLoadingText ? (
        <span
          className={clsx(styles.loadingText, classNames?.loadingText)}
          style={partStyles?.loadingText}
        >
          {resolvedLoadingText}
        </span>
      ) : (
        formatLabel(children, autoInsertSpace && variant !== "ghost" && variant !== "link")
      )}
      {renderIcon("end")}
    </>
  );

  const sharedProps = {
    className: classes,
    style: mergedStyle,
    "data-kx-button": "",
    "data-loading": isLoading || undefined,
    "aria-busy": isLoading || undefined,
  };

  if (href !== undefined) {
    // Strip button-only attributes for legacy ButtonProps callers; all native anchor attrs remain.
    const {
      form: _form,
      formAction: _formAction,
      formEncType: _formEncType,
      formMethod: _formMethod,
      formNoValidate: _formNoValidate,
      formTarget: _formTarget,
      value: _value,
      ...rest
    } = props;
    const anchorProps = rest as unknown as ComponentPropsWithRef<"a">;
    const { onClick: onAnchorClick, onAuxClick: onAnchorAuxClick } = rawProps as ButtonLinkProps;
    return (
      <a
        {...anchorProps}
        {...sharedProps}
        className={resolveClassName({ disabled: isDisabled })}
        style={resolveStyle({ disabled: isDisabled })}
        href={isDisabled ? undefined : href}
        role={isDisabled ? (anchorProps.role ?? "link") : anchorProps.role}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        download={download}
        referrerPolicy={referrerPolicy}
        ref={anchorRef}
        aria-disabled={isDisabled || undefined}
        tabIndex={
          isDisabled
            ? focusableWhenDisabled
              ? (anchorProps.tabIndex ?? 0)
              : -1
            : anchorProps.tabIndex
        }
        onAuxClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onAnchorAuxClick?.(event);
        }}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (isDisabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          showRipple(event);
          onAnchorClick?.(event);
        }}
      >
        {content}
        {rippleNode}
      </a>
    );
  }

  return (
    <BaseButton
      {...props}
      {...sharedProps}
      ref={buttonRef}
      render={render}
      nativeButton={nativeButton}
      focusableWhenDisabled={focusableWhenDisabled}
      onAuxClick={(event) => {
        if (isDisabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onAuxClick?.(event);
      }}
      type={type ?? "button"}
      disabled={isDisabled}
      onClick={(event) => {
        showRipple(event);
        onClick?.(event);
      }}
    >
      {content}
      {rippleNode}
    </BaseButton>
  );
}
