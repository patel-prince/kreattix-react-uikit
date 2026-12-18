import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Accordion.module.css";

export type AccordionVariant = "default" | "bordered" | "ghost";
export type AccordionColor = SemanticColor;
export type AccordionSize = Size;
export type AccordionRadius = Radius;

export interface AccordionOwnProps {
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  variant?: AccordionVariant;
  separated?: boolean;
  filled?: boolean;
  hoverable?: boolean;
  color?: AccordionColor;
  size?: AccordionSize;
  radius?: AccordionRadius;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

export type AccordionProps = AccordionOwnProps;

export interface AccordionItemProps {
  value: string;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

function AccordionItem({ value, disabled, className, children }: AccordionItemProps) {
  return (
    <BaseAccordion.Item value={value} disabled={disabled} className={clsx(styles.item, className)}>
      {children}
    </BaseAccordion.Item>
  );
}

export interface AccordionTriggerProps {
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

function AccordionTrigger({ icon, className, children }: AccordionTriggerProps) {
  return (
    <BaseAccordion.Header className={styles.header}>
      <BaseAccordion.Trigger className={clsx(styles.trigger, className)}>
        <span>{children}</span>
        <span className={styles.chevron} aria-hidden="true">
          {icon ?? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          )}
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export interface AccordionPanelProps {
  keepMounted?: boolean;
  className?: string;
  children?: ReactNode;
}

function AccordionPanel({ keepMounted, className, children }: AccordionPanelProps) {
  return (
    <BaseAccordion.Panel keepMounted={keepMounted} className={clsx(styles.panel, className)}>
      <div className={styles.panelInner}>{children}</div>
    </BaseAccordion.Panel>
  );
}

function AccordionRoot(rawProps: AccordionProps) {
  const {
    multiple,
    value,
    defaultValue,
    onValueChange,
    variant,
    separated,
    filled,
    hoverable,
    color,
    size,
    radius,
    disabled,
    className,
    children,
  } = useComponentProps("Accordion", rawProps, {
    multiple: false,
    variant: "bordered",
    separated: false,
    filled: false,
    hoverable: true,
    size: "md",
    radius: "md",
    disabled: false,
  });

  return (
    <BaseAccordion.Root
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next as string[])}
      disabled={disabled}
      className={clsx(
        styles.root,
        styles[`variant-${variant}`],
        separated && styles.separated,
        filled && styles.filled,
        hoverable && styles.hoverable,
        color && styles[`color-${color}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        className,
      )}
    >
      {children}
    </BaseAccordion.Root>
  );
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});
