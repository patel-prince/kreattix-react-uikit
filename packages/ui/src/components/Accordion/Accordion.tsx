import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootChangeEventDetails } from "@base-ui/react/accordion";
import clsx from "clsx";
import type { ComponentPropsWithRef, KeyboardEvent, ReactNode } from "react";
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
  onValueChange?: (value: string[], eventDetails: AccordionRootChangeEventDetails) => void;
  variant?: AccordionVariant;
  separated?: boolean;
  filled?: boolean;
  hoverable?: boolean;
  color?: AccordionColor;
  size?: AccordionSize;
  radius?: AccordionRadius;
  disabled?: boolean;
}

export type AccordionProps = AccordionOwnProps &
  Omit<ComponentPropsWithRef<typeof BaseAccordion.Root>, keyof AccordionOwnProps>;

export type AccordionItemProps = Omit<
  ComponentPropsWithRef<typeof BaseAccordion.Item>,
  "value" | "disabled"
> & {
  value: string;
  disabled?: boolean;
};

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return <BaseAccordion.Item className={clsx(styles.item, className)} {...props} />;
}

export interface AccordionTriggerProps
  extends ComponentPropsWithRef<typeof BaseAccordion.Trigger> {
  icon?: ReactNode;
}

function AccordionTrigger({ icon, className, children, ...props }: AccordionTriggerProps) {
  return (
    <BaseAccordion.Header className={styles.header}>
      <BaseAccordion.Trigger
        data-kx-accordion-trigger=""
        className={clsx(styles.trigger, className)}
        {...props}
      >
        {children}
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

export type AccordionPanelProps = ComponentPropsWithRef<typeof BaseAccordion.Panel>;

function AccordionPanel({ className, children, ...props }: AccordionPanelProps) {
  return (
    <BaseAccordion.Panel className={clsx(styles.panel, className)} {...props}>
      <div className={styles.panelInner}>{children}</div>
    </BaseAccordion.Panel>
  );
}

function handleArrowKeys(event: KeyboardEvent<HTMLDivElement>) {
  const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
  const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";
  const first = event.key === "Home";
  const last = event.key === "End";
  if (!forward && !backward && !first && !last) return;

  const triggers = Array.from(
    event.currentTarget.querySelectorAll<HTMLButtonElement>(
      "[data-kx-accordion-trigger]:not([data-disabled])",
    ),
  );
  const index = triggers.indexOf(event.target as HTMLButtonElement);
  if (index === -1 || triggers.length === 0) return;

  let next = index;
  if (forward) next = (index + 1) % triggers.length;
  else if (backward) next = (index - 1 + triggers.length) % triggers.length;
  else if (first) next = 0;
  else if (last) next = triggers.length - 1;
  if (next === index) return;

  event.preventDefault();
  triggers[next].focus();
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
    ...props
  } = useComponentProps("Accordion", rawProps, {
    multiple: false,
    variant: "bordered",
    separated: false,
    filled: true,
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
      onValueChange={onValueChange}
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
      {...props}
      onKeyDown={(event) => {
        handleArrowKeys(event);
        props.onKeyDown?.(event);
      }}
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
