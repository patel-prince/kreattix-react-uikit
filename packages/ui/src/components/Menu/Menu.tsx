import { Menu as BaseMenu } from "@base-ui/react/menu";
import clsx from "clsx";
import type { ReactElement, ReactNode } from "react";
import type { Radius } from "../../types/common";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import styles from "./Menu.module.css";

export type MenuSide = "top" | "bottom" | "left" | "right";
export type MenuAlign = "start" | "center" | "end";
export type MenuRadius = Radius;

export interface MenuProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

function MenuRoot({ open, defaultOpen, onOpenChange, children }: MenuProps) {
  return (
    <BaseMenu.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      {children}
    </BaseMenu.Root>
  );
}

function MenuTrigger({ children }: { children: ReactElement }) {
  return <BaseMenu.Trigger render={children} />;
}

export interface MenuContentProps {
  side?: MenuSide;
  align?: MenuAlign;
  sideOffset?: number;
  radius?: MenuRadius;
  className?: string;
  children?: ReactNode;
}

function MenuContent(rawProps: MenuContentProps) {
  const { side, align, sideOffset, radius, className, children } = useComponentProps(
    "Menu",
    rawProps,
    {
      side: "bottom",
      align: "start",
      sideOffset: 6,
      radius: "md",
    },
  );
  const portalContainer = usePortalContainer();

  return (
    <BaseMenu.Portal container={portalContainer ?? undefined}>
      <BaseMenu.Positioner side={side} align={align} sideOffset={sideOffset}>
        <BaseMenu.Popup className={clsx(styles.popup, styles[`radius-${radius}`], className)}>
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface MenuItemProps {
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  icon?: ReactNode;
  shortcut?: ReactNode;
  className?: string;
  children?: ReactNode;
}

function MenuItem({
  onClick,
  disabled,
  danger,
  icon,
  shortcut,
  className,
  children,
}: MenuItemProps) {
  return (
    <BaseMenu.Item
      onClick={onClick}
      disabled={disabled}
      className={clsx(styles.item, danger && styles.danger, className)}
    >
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.labelText}>{children}</span>
      {shortcut ? <span className={styles.shortcut}>{shortcut}</span> : null}
    </BaseMenu.Item>
  );
}

function MenuSeparator({ className }: { className?: string }) {
  return <BaseMenu.Separator className={clsx(styles.separator, className)} />;
}

function MenuGroup({ children }: { children?: ReactNode }) {
  return <BaseMenu.Group>{children}</BaseMenu.Group>;
}

function MenuLabel({ className, children }: { className?: string; children?: ReactNode }) {
  return <BaseMenu.GroupLabel className={clsx(styles.groupLabel, className)}>{children}</BaseMenu.GroupLabel>;
}

function MenuSub({ children }: { children?: ReactNode }) {
  return <BaseMenu.SubmenuRoot>{children}</BaseMenu.SubmenuRoot>;
}

export interface MenuSubTriggerProps {
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

function MenuSubTrigger({ disabled, icon, className, children }: MenuSubTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger disabled={disabled} className={clsx(styles.item, className)}>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.labelText}>{children}</span>
      <span className={styles.chevron} aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </span>
    </BaseMenu.SubmenuTrigger>
  );
}

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Item: MenuItem,
  Separator: MenuSeparator,
  Group: MenuGroup,
  Label: MenuLabel,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
});
