import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
import clsx from "clsx";
import {
  useEffect,
  useLayoutEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import type { Radius, Size } from "../../types/common";
import type { ButtonColor, ButtonTextColor } from "../Button";
import { needsDarkForeground, relativeLuminance } from "../../utils/color";
import { useComponentProps, usePortalContainer, useTheme } from "../ThemeProvider";
import styles from "./Tooltip.module.css";

export type TooltipSide = "top" | "bottom" | "left" | "right";
export type TooltipAlign = "start" | "center" | "end";
export type TooltipColor = ButtonColor | "dark" | "light";
export type TooltipVariant = "solid" | "soft" | "outline";
export type TooltipTextColor = ButtonTextColor;
export type TooltipRadius = Radius;
export type TooltipSize = Size;
export type TooltipPart = "positioner" | "popup" | "arrow";

export interface TooltipOwnProps {
  content: ReactNode;
  children: ReactElement;
  side?: TooltipSide;
  align?: TooltipAlign;
  sideOffset?: number;
  alignOffset?: number;
  dir?: "ltr" | "rtl";
  delay?: number;
  closeDelay?: number;
  closeOnClick?: boolean;
  arrow?: boolean;
  disabled?: boolean;
  radius?: TooltipRadius;
  size?: TooltipSize;
  color?: TooltipColor;
  variant?: TooltipVariant;
  /** Foreground override on solid tooltips; inverse and fixed light/dark maintain their paired contrast. */
  textColor?: TooltipTextColor;
  maxWidth?: number | string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  classNames?: Partial<Record<TooltipPart, string>>;
  styles?: Partial<Record<TooltipPart, CSSProperties>>;
  style?: CSSProperties;
}

export type TooltipProps = TooltipOwnProps;
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const semantic = new Set(["primary", "success", "warning", "danger", "info", "neutral"]);

export function Tooltip(rawProps: TooltipProps) {
  const {
    content,
    children,
    side,
    align,
    sideOffset,
    alignOffset,
    dir,
    delay,
    closeDelay,
    closeOnClick,
    arrow,
    disabled,
    radius,
    size,
    color,
    variant,
    textColor,
    maxWidth,
    open,
    defaultOpen,
    onOpenChange,
    className,
    classNames,
    styles: partStyles,
    style,
  } = useComponentProps("Tooltip", rawProps, {
    side: "top",
    align: "center",
    sideOffset: 6,
    alignOffset: 0,
    delay: 200,
    closeDelay: 0,
    closeOnClick: true,
    arrow: true,
    disabled: false,
    radius: "md",
    size: "md",
    color: "inverse",
    variant: "solid",
    textColor: "default",
    maxWidth: 260,
  });
  const portalContainer = usePortalContainer();
  const inheritedDirection = useDirection();
  const triggerDirection = (children.props as { dir?: string }).dir;
  const direction =
    dir ??
    (triggerDirection === "rtl" || triggerDirection === "ltr"
      ? triggerDirection
      : inheritedDirection);
  const { theme, colors } = useTheme();
  const tooltipId = "kx-tooltip-" + useId();
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const [autoForeground, setAutoForeground] = useState<string | undefined>();
  const fixed = color === "inverse" || color === "dark" || color === "light";
  const darkBackground = color === "dark" || (color === "inverse" && theme === "light");
  const accent = fixed
    ? darkBackground
      ? "#000000"
      : "#ffffff"
    : color === "neutral"
      ? "var(--kx-text-muted)"
      : semantic.has(color)
        ? "var(--kx-" + color + ")"
        : "var(--kx-" + color + "-500)";
  const defaultForeground = fixed
    ? darkBackground
      ? "#ffffff"
      : "#000000"
    : textColor === "light" || (textColor === "default" && theme === "light")
      ? "#ffffff"
      : "#000000";
  const auto = variant === "solid" && textColor === "auto" && !fixed;

  useIsomorphicLayoutEffect(() => {
    if (!auto || !popup) {
      setAutoForeground(undefined);
      return;
    }
    const luminance = relativeLuminance(getComputedStyle(popup).backgroundColor);
    setAutoForeground(
      luminance === null ? undefined : needsDarkForeground(luminance) ? "#000000" : "#ffffff",
    );
  }, [auto, popup, color, theme, colors, style, partStyles?.popup, className, classNames?.popup]);

  // A disabled tooltip must leave the trigger and its own disabled state untouched.
  if (disabled || content == null || content === "" || content === false) return children;

  const popupStyle = {
    "--kx-tooltip-accent": accent,
    "--kx-tooltip-tint-base": theme === "light" ? "#ffffff" : "#000000",
    "--kx-tooltip-tint-pct": theme === "light" ? "20%" : "34%",
    "--kx-tooltip-on": auto ? (autoForeground ?? defaultForeground) : defaultForeground,
    "--kx-tooltip-max": typeof maxWidth === "number" ? Math.max(0, maxWidth) + "px" : maxWidth,
    ...style,
    ...partStyles?.popup,
  } as CSSProperties;
  return (
    <DirectionProvider direction={direction}>
      <BaseTooltip.Provider delay={Math.max(0, delay)} closeDelay={Math.max(0, closeDelay)}>
        <BaseTooltip.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
          <BaseTooltip.Trigger
            render={children}
            dir={dir ?? triggerDirection}
            closeOnClick={closeOnClick}
            aria-describedby={
              [
                (children.props as { "aria-describedby"?: string })["aria-describedby"],
                popup ? tooltipId : undefined,
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
          />
          <BaseTooltip.Portal container={portalContainer ?? undefined}>
            <BaseTooltip.Positioner
              dir={direction}
              side={side}
              align={align}
              sideOffset={sideOffset}
              alignOffset={alignOffset}
              className={clsx(styles.positioner, classNames?.positioner)}
              style={partStyles?.positioner}
            >
              <BaseTooltip.Popup
                ref={setPopup}
                role="tooltip"
                id={tooltipId}
                data-variant={variant}
                data-color={color}
                className={clsx(
                  styles.popup,
                  styles["variant-" + variant],
                  styles["size-" + size],
                  styles["radius-" + radius],
                  className,
                  classNames?.popup,
                )}
                style={popupStyle}
              >
                {arrow && (
                  <BaseTooltip.Arrow
                    className={clsx(styles.arrow, classNames?.arrow)}
                    style={partStyles?.arrow}
                  >
                    <svg width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
                      <path d="M-0.5 -1.5H12.5L6 6Z" fill="var(--kx-tooltip-bg)" />
                      <path
                        d="M0 0L6 6L12 0"
                        fill="none"
                        stroke="var(--kx-tooltip-rim)"
                        strokeWidth="1"
                      />
                    </svg>
                  </BaseTooltip.Arrow>
                )}
                {content}
              </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </BaseTooltip.Portal>
        </BaseTooltip.Root>
      </BaseTooltip.Provider>
    </DirectionProvider>
  );
}
