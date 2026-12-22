import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootChangeEventDetails } from "@base-ui/react/accordion";
import clsx from "clsx";
import {
  createContext,
  useContext,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Accordion.module.css";

export type AccordionVariant = "default" | "bordered" | "ghost";
export type AccordionColor = SemanticColor;
export type AccordionSize = Size;
export type AccordionRadius = Radius;
export type AccordionIconPosition = "start" | "end";
export type AccordionClickArea = "trigger" | "header" | "icon" | "none";

interface AccordionConfig {
  iconPosition: AccordionIconPosition;
  clickArea: AccordionClickArea;
}

const DEFAULT_CONFIG: AccordionConfig = { iconPosition: "end", clickArea: "trigger" };
const AccordionConfigContext = createContext<AccordionConfig>(DEFAULT_CONFIG);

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
  /** Default click area for triggers. Each trigger can override it. */
  clickArea?: AccordionClickArea;
  /** Default icon side for triggers. Each trigger can override it. */
  iconPosition?: AccordionIconPosition;
  /** Text direction. Sets `dir` on the root for RTL layout. */
  dir?: "ltr" | "rtl";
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
  /** Node that replaces the default chevron. */
  icon?: ReactNode;
  /** Icon side. Overrides the root `iconPosition`. */
  iconPosition?: AccordionIconPosition;
  /** Hide the icon and keep the trigger label only. */
  hideIcon?: boolean;
  /** Content at the end of the header. It sits outside the trigger button. */
  extra?: ReactNode;
  /** Click area for this trigger. Overrides the root `clickArea`. */
  clickArea?: AccordionClickArea;
}

const INTERACTIVE_SELECTOR =
  "button, a, input, select, textarea, label, [role='button'], [contenteditable='true']";

function AccordionTrigger({
  icon,
  iconPosition,
  hideIcon = false,
  extra,
  clickArea,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const config = useContext(AccordionConfigContext);
  const area = clickArea ?? config.clickArea;
  const position = iconPosition ?? config.iconPosition;

  const iconOnlyClick = area === "icon" || area === "none";

  // Block pointer clicks that are outside the allowed area before they reach
  // the Base UI trigger button. Keyboard activation sends a click with no
  // pointer detail, so Enter and Space still toggle the item.
  const handleHeaderClickCapture = (event: MouseEvent<HTMLHeadingElement>) => {
    if (event.detail === 0) return;
    const target = event.target as Element;
    if (!target.closest("[data-kx-accordion-trigger]")) return;
    if (area === "icon" && target.closest("[data-kx-accordion-icon]")) return;
    event.stopPropagation();
  };

  // With the header click area, a click on empty header space or plain extra
  // content opens or closes the item. Clicks on the trigger and on interactive
  // elements inside extra keep their own behavior.
  const handleHeaderClick = (event: MouseEvent<HTMLHeadingElement>) => {
    const trigger = event.currentTarget.querySelector<HTMLButtonElement>(
      "[data-kx-accordion-trigger]",
    );
    if (!trigger) return;
    const target = event.target as Element;
    if (trigger.contains(target)) return;
    if (target.closest(INTERACTIVE_SELECTOR)) return;
    trigger.click();
  };

  const iconNode = hideIcon ? null : (
    <span className={styles.chevron} data-kx-accordion-icon="" aria-hidden="true">
      {icon ?? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </span>
  );

  return (
    <BaseAccordion.Header
      className={styles.header}
      data-kx-click-area={area}
      onClickCapture={iconOnlyClick ? handleHeaderClickCapture : undefined}
      onClick={area === "header" ? handleHeaderClick : undefined}
    >
      <BaseAccordion.Trigger
        data-kx-accordion-trigger=""
        className={clsx(styles.trigger, className)}
        {...props}
      >
        {position === "start" && iconNode}
        <span className={styles.triggerContent}>{children}</span>
        {position === "end" && iconNode}
      </BaseAccordion.Trigger>
      {extra != null && <span className={styles.extra}>{extra}</span>}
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

function isRtlElement(element: HTMLElement) {
  const closest = element.closest("[dir]");
  if (closest) return closest.getAttribute("dir") === "rtl";
  return getComputedStyle(element).direction === "rtl";
}

function handleArrowKeys(event: KeyboardEvent<HTMLDivElement>) {
  let key = event.key;
  const horizontal = event.currentTarget.getAttribute("data-orientation") === "horizontal";
  if (horizontal && isRtlElement(event.currentTarget)) {
    if (key === "ArrowRight") key = "ArrowLeft";
    else if (key === "ArrowLeft") key = "ArrowRight";
  }

  const forward = key === "ArrowDown" || key === "ArrowRight";
  const backward = key === "ArrowUp" || key === "ArrowLeft";
  const first = key === "Home";
  const last = key === "End";
  if (!forward && !backward && !first && !last) return;

  const root = event.currentTarget;
  const triggers = Array.from(
    root.querySelectorAll<HTMLButtonElement>(
      "[data-kx-accordion-trigger]:not([data-disabled])",
    ),
  ).filter((trigger) => trigger.closest("[data-kx-accordion-root]") === root);
  const index = triggers.indexOf(event.target as HTMLButtonElement);
  if (index === -1 || triggers.length === 0) return;

  let next = index;
  if (forward) next = (index + 1) % triggers.length;
  else if (backward) next = (index - 1 + triggers.length) % triggers.length;
  else if (first) next = 0;
  else if (last) next = triggers.length - 1;
  if (next === index) return;

  event.preventDefault();
  event.stopPropagation();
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
    clickArea,
    iconPosition,
    dir,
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
    clickArea: "trigger",
    iconPosition: "end",
  });

  return (
    <BaseAccordion.Root
      data-kx-accordion-root=""
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      dir={dir}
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
      <AccordionConfigContext.Provider value={{ iconPosition, clickArea }}>
        {children}
      </AccordionConfigContext.Provider>
    </BaseAccordion.Root>
  );
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});
