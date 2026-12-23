import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import { useComponentProps, useTheme } from "../ThemeProvider";
import { needsDarkForeground, relativeLuminance } from "../../utils/color";
import styles from "./Button.module.css";

export type ButtonVariant =
  | "solid"
  | "outline"
  | "ghost"
  | "soft"
  | "dashed"
  | "link";
export type ButtonColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";
export type ButtonShape = "default" | "round" | "circle";
export type ButtonIconPosition = "start" | "end";
export type ButtonPart = "root" | "icon" | "spinner" | "loadingIcon" | "loadingText";

export interface ButtonLoadingConfig {
  /** Show the loading state after this many milliseconds. The button is disabled at once. */
  delay?: number;
  icon?: ReactNode;
  text?: ReactNode;
}

export interface ButtonOwnProps {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  radius?: ButtonRadius;
  shape?: ButtonShape;
  /** Shortcut for color="danger". */
  danger?: boolean;
  loading?: boolean | ButtonLoadingConfig;
  loadingIcon?: ReactNode;
  loadingText?: ReactNode;
  fullWidth?: boolean;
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

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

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

export function Button(rawProps: ButtonProps) {
  const {
    variant,
    color,
    size,
    radius,
    shape,
    danger,
    loading,
    loadingIcon,
    loadingText,
    fullWidth,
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
    ...props
  } = useComponentProps("Button", rawProps, {
    variant: "solid",
    color: "primary",
    size: "md",
    radius: "md",
    shape: "default",
    iconPosition: "start",
    loading: false,
    fullWidth: false,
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

  const rootRef = useRef<HTMLElement | null>(null);
  const setsRef = useCallback(
    (node: HTMLElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as { current: HTMLElement | null }).current = node;
    },
    [ref],
  );

  // Solid buttons pick a readable foreground from the final background color,
  // so light theme colors such as warning keep contrast.
  const solidNeedsContrast = variant === "solid" && effectiveColor !== "neutral";
  const [darkText, setDarkText] = useState(false);

  useIsomorphicLayoutEffect(() => {
    if (!solidNeedsContrast) {
      setDarkText(false);
      return;
    }
    const element = rootRef.current;
    if (!element) return;
    const background = window.getComputedStyle(element).backgroundColor;
    const luminance = relativeLuminance(background);
    setDarkText(luminance !== null && needsDarkForeground(luminance));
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
    variant,
  ]);

  const classes = clsx(
    styles.button,
    styles[size],
    styles[`variant-${variant}`],
    styles[`color-${effectiveColor}`],
    hasExplicitRadius && styles[`radius-${radius}`],
    shape !== "default" && styles[`shape-${shape}`],
    fullWidth && styles.fullWidth,
    classNames?.root,
    className,
  );

  const mergedStyle: CSSProperties | undefined =
    darkText || partStyles?.root || (style && typeof style !== "function")
      ? ({
          ...(typeof style === "object" ? style : undefined),
          ...partStyles?.root,
          ...(darkText ? { "--kx-btn-on": "#000000" } : null),
        } as CSSProperties)
      : typeof style === "function"
        ? (style as CSSProperties)
        : undefined;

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
          <span
            className={clsx(styles.spinner, classNames?.spinner)}
            style={partStyles?.spinner}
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
        children
      )}
      {renderIcon("end")}
    </>
  );

  if (href !== undefined) {
    const anchorProps = props as unknown as ComponentPropsWithRef<"a">;
    return (
      <a
        {...anchorProps}
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        download={download}
        referrerPolicy={referrerPolicy}
        ref={setsRef as Ref<HTMLAnchorElement>}
        className={classes}
        style={mergedStyle}
        data-kx-button=""
        data-loading={isLoading || undefined}
        aria-busy={isLoading || undefined}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (isDisabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          (onClick as unknown as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined)?.(
            event,
          );
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <BaseButton
      {...props}
      ref={setsRef}
      type={type ?? "button"}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      style={mergedStyle}
      data-kx-button=""
      data-loading={isLoading || undefined}
      onClick={onClick}
    >
      {content}
    </BaseButton>
  );
}
