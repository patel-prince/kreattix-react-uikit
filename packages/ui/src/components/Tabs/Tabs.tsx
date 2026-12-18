import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Tabs.module.css";

export type TabsVariant = "underline" | "soft" | "pill" | "enclosed" | "enclosed-soft" | "segmented";
export type TabsColor = SemanticColor;
export type TabsSize = Size;
export type TabsRadius = Radius;
export type TabsOrientation = "horizontal" | "vertical";
export type TabsValue = string | number;

export interface TabsOwnProps {
  value?: TabsValue;
  defaultValue?: TabsValue;
  onValueChange?: (value: TabsValue) => void;
  variant?: TabsVariant;
  color?: TabsColor;
  size?: TabsSize;
  radius?: TabsRadius;
  orientation?: TabsOrientation;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

export type TabsProps = TabsOwnProps;

function TabsList({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <BaseTabs.List className={clsx(styles.list, className)}>
      <BaseTabs.Indicator className={styles.indicator} />
      {children}
    </BaseTabs.List>
  );
}

export interface TabsTabProps {
  value: TabsValue;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

function TabsTab({ value, disabled, icon, className, children }: TabsTabProps) {
  return (
    <BaseTabs.Tab value={value} disabled={disabled} className={clsx(styles.tab, className)}>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </BaseTabs.Tab>
  );
}

export interface TabsPanelProps {
  value: TabsValue;
  keepMounted?: boolean;
  className?: string;
  children?: ReactNode;
}

function TabsPanel({ value, keepMounted, className, children }: TabsPanelProps) {
  return (
    <BaseTabs.Panel value={value} keepMounted={keepMounted} className={clsx(styles.panel, className)}>
      {children}
    </BaseTabs.Panel>
  );
}

function TabsRoot(rawProps: TabsProps) {
  const {
    value,
    defaultValue,
    onValueChange,
    variant,
    color,
    size,
    radius,
    orientation,
    fullWidth,
    className,
    children,
  } = useComponentProps("Tabs", rawProps, {
    variant: "underline",
    size: "md",
    radius: "md",
    orientation: "horizontal",
    fullWidth: false,
  });

  return (
    <BaseTabs.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next as TabsValue)}
      orientation={orientation}
      className={clsx(
        styles.root,
        styles[`variant-${variant}`],
        color && styles[`color-${color}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        styles[`orientation-${orientation}`],
        fullWidth && styles.fullWidth,
        className,
      )}
    >
      {children}
    </BaseTabs.Root>
  );
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
});
