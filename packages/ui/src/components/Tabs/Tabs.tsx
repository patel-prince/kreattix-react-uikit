import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootChangeEventDetails } from "@base-ui/react/tabs";
import clsx from "clsx";
import type { ComponentPropsWithRef, ReactNode } from "react";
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
  onValueChange?: (value: TabsValue, eventDetails: TabsRootChangeEventDetails) => void;
  variant?: TabsVariant;
  color?: TabsColor;
  size?: TabsSize;
  radius?: TabsRadius;
  orientation?: TabsOrientation;
  fullWidth?: boolean;
}

export type TabsProps = TabsOwnProps &
  Omit<ComponentPropsWithRef<typeof BaseTabs.Root>, keyof TabsOwnProps>;

export type TabsListProps = ComponentPropsWithRef<typeof BaseTabs.List>;

function TabsList({ className, children, ...props }: TabsListProps) {
  return (
    <BaseTabs.List className={clsx(styles.list, className)} {...props}>
      <BaseTabs.Indicator className={styles.indicator} />
      {children}
    </BaseTabs.List>
  );
}

export interface TabsTabProps
  extends Omit<ComponentPropsWithRef<typeof BaseTabs.Tab>, "value" | "disabled"> {
  value: TabsValue;
  disabled?: boolean;
  icon?: ReactNode;
}

function TabsTab({ value, disabled, icon, className, children, ...props }: TabsTabProps) {
  return (
    <BaseTabs.Tab
      value={value}
      disabled={disabled}
      className={clsx(styles.tab, className)}
      {...props}
    >
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </BaseTabs.Tab>
  );
}

export type TabsPanelProps = Omit<ComponentPropsWithRef<typeof BaseTabs.Panel>, "value"> & {
  value: TabsValue;
};

function TabsPanel({ value, className, children, ...props }: TabsPanelProps) {
  return (
    <BaseTabs.Panel value={value} className={clsx(styles.panel, className)} {...props}>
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
    ...props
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
      onValueChange={(next, eventDetails) => onValueChange?.(next as TabsValue, eventDetails)}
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
      {...props}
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
