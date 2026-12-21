import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import clsx from "clsx";
import type { ReactElement, ReactNode } from "react";
import type { Radius } from "../../types/common";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import styles from "./Tooltip.module.css";

export type TooltipSide = "top" | "bottom" | "left" | "right";
export type TooltipAlign = "start" | "center" | "end";
export type TooltipColor = "dark" | "light";
export type TooltipRadius = Radius;

export interface TooltipOwnProps {
  content: ReactNode;
  children: ReactElement;
  side?: TooltipSide;
  align?: TooltipAlign;
  sideOffset?: number;
  delay?: number;
  arrow?: boolean;
  disabled?: boolean;
  radius?: TooltipRadius;
  color?: TooltipColor;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export type TooltipProps = TooltipOwnProps;

export function Tooltip(rawProps: TooltipProps) {
  const {
    content,
    children,
    side,
    align,
    sideOffset,
    delay,
    arrow,
    disabled,
    radius,
    color,
    open,
    defaultOpen,
    onOpenChange,
    className,
  } = useComponentProps("Tooltip", rawProps, {
    side: "top",
    align: "center",
    sideOffset: 6,
    delay: 200,
    arrow: true,
    disabled: false,
    radius: "md",
    color: "dark",
  });
  const portalContainer = usePortalContainer();

  if (disabled || content === undefined || content === null || content === "") {
    return children;
  }

  return (
    <BaseTooltip.Provider delay={delay}>
      <BaseTooltip.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen) => onOpenChange?.(nextOpen)}
      >
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal container={portalContainer ?? undefined}>
          <BaseTooltip.Positioner side={side} align={align} sideOffset={sideOffset}>
            <BaseTooltip.Popup
              className={clsx(
                styles.popup,
                styles[`color-${color}`],
                styles[`radius-${radius}`],
                className,
              )}
            >
              {arrow ? (
                <BaseTooltip.Arrow className={styles.arrow}>
                  <svg width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
                    <path d="M0 0L6 6L12 0Z" />
                  </svg>
                </BaseTooltip.Arrow>
              ) : null}
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}
