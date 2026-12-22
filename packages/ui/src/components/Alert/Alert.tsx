import clsx from "clsx";
import {
  Component,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  ErrorInfo,
  MouseEvent,
  ReactNode,
} from "react";
import type { Radius } from "../../types/common";
import { useComponentProps, useTheme } from "../ThemeProvider";
import styles from "./Alert.module.css";

export type AlertVariant = "soft" | "solid" | "outline" | "subtle";
export type AlertColor =
  | "default"
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "neutral";
export type AlertRadius = Radius;
export type AlertPart = "root" | "icon" | "content" | "title" | "description" | "action" | "close";

export interface AlertClosableConfig {
  closeIcon?: ReactNode;
  closeLabel?: string;
  disabled?: boolean;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  afterClose?: () => void;
}

export interface AlertOwnProps {
  variant?: AlertVariant;
  color?: AlertColor;
  radius?: AlertRadius;
  title?: ReactNode;
  icon?: ReactNode | false;
  closable?: boolean | AlertClosableConfig;
  closeLabel?: string;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  afterClose?: () => void;
  autoDismiss?: number;
  onDismiss?: () => void;
  action?: ReactNode;
  banner?: boolean;
  classNames?: Partial<Record<AlertPart, string>>;
  styles?: Partial<Record<AlertPart, CSSProperties>>;
}

export type AlertProps = AlertOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof AlertOwnProps | "title">;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function srgbToLinear(channel: number) {
  const value = Math.min(1, Math.max(0, channel));
  return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}

function luminanceFromLinear(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Relative luminance (WCAG) of a computed CSS color, or null when the format is unknown. */
function relativeLuminance(color: string): number | null {
  const value = color.trim();

  const rgb = value.match(/^rgba?\(\s*([\d.]+%?)[,\s]+([\d.]+%?)[,\s]+([\d.]+%?)/i);
  if (rgb) {
    const channels = rgb.slice(1, 4).map((part) => {
      const parsed = parseFloat(part);
      const channel = part.endsWith("%") ? parsed / 100 : parsed / 255;
      return srgbToLinear(channel);
    });
    if (channels.some(Number.isNaN)) return null;
    return luminanceFromLinear(channels[0], channels[1], channels[2]);
  }

  const srgb = value.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
  if (srgb) {
    const channels = srgb.slice(1, 4).map((part) => srgbToLinear(parseFloat(part)));
    if (channels.some(Number.isNaN)) return null;
    return luminanceFromLinear(channels[0], channels[1], channels[2]);
  }

  const oklch = value.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)/i);
  if (oklch) {
    const lightness = oklch[1].endsWith("%")
      ? parseFloat(oklch[1]) / 100
      : parseFloat(oklch[1]);
    const chroma = parseFloat(oklch[2]);
    const hue = (parseFloat(oklch[3]) * Math.PI) / 180;
    const a = chroma * Math.cos(hue);
    const b = chroma * Math.sin(hue);
    const l = Math.pow(lightness + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(lightness - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(lightness - 0.0894841775 * a - 1.291485548 * b, 3);
    const clamp = (channel: number) => Math.min(1, Math.max(0, channel));
    const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
    const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
    const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
    return luminanceFromLinear(r, g, bl);
  }

  return null;
}

function needsDarkForeground(luminance: number) {
  const contrastWithBlack = (luminance + 0.05) / 0.05;
  const contrastWithWhite = 1.05 / (luminance + 0.05);
  return contrastWithBlack >= contrastWithWhite;
}

function IconSvg({ size = 18, children }: { size?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function DefaultIcon({ color }: { color: AlertColor }) {
  if (color === "success") {
    return (
      <IconSvg>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </IconSvg>
    );
  }
  if (color === "warning") {
    return (
      <IconSvg>
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </IconSvg>
    );
  }
  if (color === "danger") {
    return (
      <IconSvg>
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </IconSvg>
    );
  }
  return (
    <IconSvg>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </IconSvg>
  );
}

function CloseIcon() {
  return (
    <IconSvg size={16}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconSvg>
  );
}

function AlertRoot(rawProps: AlertProps) {
  const { components, theme, colors } = useTheme();
  const alertTheme = components?.Alert;
  const {
    variant,
    color,
    radius,
    title,
    icon,
    closable,
    closeLabel,
    onClose,
    afterClose,
    autoDismiss,
    onDismiss,
    action,
    banner,
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Alert", rawProps, {
    variant: "subtle",
    color: "info",
    radius: "md",
    closable: false,
    closeLabel: "Close alert",
    banner: false,
    autoDismiss: 0,
  });

  const hasExplicitColor =
    rawProps.color !== undefined || alertTheme?.defaultProps?.color !== undefined;
  const hasExplicitRadius =
    rawProps.radius !== undefined || alertTheme?.defaultProps?.radius !== undefined;
  const effectiveColor: AlertColor = banner && !hasExplicitColor ? "warning" : color;
  const effectiveRadius: AlertRadius = banner && !hasExplicitRadius ? "none" : radius;

  const isClosable = Boolean(closable);
  const closeConfig: AlertClosableConfig =
    typeof closable === "object" && closable !== null ? closable : {};
  const resolvedCloseLabel = closeConfig.closeLabel ?? closeLabel;
  const resolvedOnClose = closeConfig.onClose ?? onClose;
  const resolvedAfterClose = closeConfig.afterClose ?? afterClose;

  const autoDismissMs = autoDismiss > 0 ? autoDismiss : 0;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(
    () => typeof document !== "undefined" && document.hidden,
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const closedRef = useRef(false);
  const afterCloseRef = useRef(resolvedAfterClose);
  afterCloseRef.current = resolvedAfterClose;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const remainingRef = useRef(autoDismissMs);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (closedRef.current) afterCloseRef.current?.();
    },
    [],
  );

  useEffect(() => {
    remainingRef.current = autoDismissMs;
  }, [autoDismissMs]);

  useEffect(() => {
    if (!autoDismissMs || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [autoDismissMs]);

  useEffect(() => {
    if (!autoDismissMs) return;
    const sync = () => setPageHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [autoDismissMs]);

  const paused = hovered || focused || pageHidden || reducedMotion;

  useEffect(() => {
    if (!autoDismissMs || closedRef.current || paused) return;
    const startedAt = Date.now();
    const id = window.setTimeout(() => {
      timerRef.current = null;
      closedRef.current = true;
      onDismissRef.current?.();
    }, remainingRef.current);
    timerRef.current = id;
    return () => {
      if (timerRef.current === id) timerRef.current = null;
      window.clearTimeout(id);
      remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAt));
    };
  }, [autoDismissMs, paused]);

  const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    closedRef.current = true;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    resolvedOnClose?.(event);
  };

  const {
    onFocus: onRootFocus,
    onBlur: onRootBlur,
    onMouseEnter: onRootMouseEnter,
    onMouseLeave: onRootMouseLeave,
    ref: forwardedRef,
    ...htmlProps
  } = props;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const forwardedRefRef = useRef(forwardedRef);
  forwardedRefRef.current = forwardedRef;
  const setRootRef = useCallback((node: HTMLDivElement | null) => {
    rootRef.current = node;
    const currentRef = forwardedRefRef.current;
    if (typeof currentRef === "function") currentRef(node);
    else if (currentRef) currentRef.current = node;
  }, []);

  const solidNeedsContrast =
    variant === "solid" && effectiveColor !== "neutral" && effectiveColor !== "default";
  const [darkSolidText, setDarkSolidText] = useState(false);

  useIsomorphicLayoutEffect(() => {
    if (!solidNeedsContrast) {
      setDarkSolidText(false);
      return;
    }
    const element = rootRef.current;
    if (!element) return;
    const background = window.getComputedStyle(element).backgroundColor;
    const luminance = relativeLuminance(background);
    setDarkSolidText(luminance !== null && needsDarkForeground(luminance));
  }, [
    solidNeedsContrast,
    effectiveColor,
    theme,
    colors,
    components,
    className,
    classNames?.root,
    partStyles?.root,
    style,
  ]);

  const classes = clsx(
    styles.alert,
    styles[`variant-${variant}`],
    styles[`color-${effectiveColor}`],
    styles[`radius-${effectiveRadius}`],
    banner && styles.banner,
    classNames?.root,
    className,
  );

  const themeIcon = alertTheme?.icons?.[effectiveColor];
  const renderedIcon =
    icon === false ? null : (
      <span
        className={clsx(styles.icon, classNames?.icon)}
        style={partStyles?.icon}
        aria-hidden="true"
      >
        {icon ?? themeIcon ?? <DefaultIcon color={effectiveColor} />}
      </span>
    );

  return (
    <div
      ref={setRootRef}
      className={classes}
      style={
        {
          ...partStyles?.root,
          ...style,
          ...(darkSolidText ? { "--kx-alert-fg": "#000000" } : null),
        } as CSSProperties
      }
      {...htmlProps}
      data-kx-alert=""
      role={props.role ?? "alert"}
      onMouseEnter={(event) => {
        if (autoDismissMs) setHovered(true);
        onRootMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        if (autoDismissMs) setHovered(false);
        onRootMouseLeave?.(event);
      }}
      onFocus={(event) => {
        if (autoDismissMs) setFocused(true);
        onRootFocus?.(event);
      }}
      onBlur={(event) => {
        if (autoDismissMs && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
        onRootBlur?.(event);
      }}
    >
      {renderedIcon}
      <div className={clsx(styles.content, classNames?.content)} style={partStyles?.content}>
        {title ? (
          <div className={clsx(styles.title, classNames?.title)} style={partStyles?.title}>
            {title}
          </div>
        ) : null}
        {children ? (
          <div
            className={clsx(styles.description, classNames?.description)}
            style={partStyles?.description}
          >
            {children}
          </div>
        ) : null}
      </div>
      {action ? (
        <div className={clsx(styles.action, classNames?.action)} style={partStyles?.action}>
          {action}
        </div>
      ) : null}
      {isClosable ? (
        <button
          type="button"
          className={clsx(styles.closeBtn, classNames?.close)}
          style={partStyles?.close}
          onClick={handleClose}
          aria-label={resolvedCloseLabel}
          disabled={closeConfig.disabled}
        >
          {closeConfig.closeIcon ?? <CloseIcon />}
        </button>
      ) : null}
    </div>
  );
}

export interface AlertErrorBoundaryFallbackInfo {
  error: Error;
  reset: () => void;
}

export interface AlertErrorBoundaryProps {
  children: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  variant?: AlertVariant;
  color?: AlertColor;
  radius?: AlertRadius;
  icon?: ReactNode | false;
  action?: ReactNode;
  fallback?: ReactNode | ((info: AlertErrorBoundaryFallbackInfo) => ReactNode);
  onError?: (error: Error, info: ErrorInfo) => void;
  resetKeys?: unknown[];
}

interface AlertErrorBoundaryState {
  error: Error | null;
}

function keysChanged(a?: unknown[], b?: unknown[]) {
  if (a === b) return false;
  if (!a || !b || a.length !== b.length) return true;
  return a.some((value, index) => !Object.is(value, b[index]));
}

export class AlertErrorBoundary extends Component<
  AlertErrorBoundaryProps,
  AlertErrorBoundaryState
> {
  state: AlertErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): AlertErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  componentDidUpdate(prevProps: AlertErrorBoundaryProps) {
    if (this.state.error && keysChanged(prevProps.resetKeys, this.props.resetKeys)) {
      this.reset();
    }
  }

  reset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const { fallback, title, description, variant, color, radius, icon, action } = this.props;
    if (typeof fallback === "function") {
      return fallback({ error, reset: this.reset });
    }
    if (fallback !== undefined) return fallback;

    return (
      <AlertRoot
        variant={variant}
        color={color ?? "danger"}
        radius={radius}
        title={title ?? "Something went wrong"}
        icon={icon}
        action={action}
      >
        {description ?? (error.message || "An unexpected error occurred.")}
      </AlertRoot>
    );
  }
}

export const Alert = Object.assign(AlertRoot, {
  ErrorBoundary: AlertErrorBoundary,
});
