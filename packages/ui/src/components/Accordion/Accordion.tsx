import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { AccordionRootChangeEventDetails } from "@base-ui/react/accordion";
import clsx, { type ClassValue } from "clsx";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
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

export type AccordionPart =
  | "root"
  | "item"
  | "header"
  | "trigger"
  | "content"
  | "icon"
  | "extra"
  | "panel"
  | "panelContent";

export type AccordionClassNames = Partial<Record<AccordionPart, string>>;
export type AccordionStyles = Partial<Record<AccordionPart, CSSProperties>>;

export interface AccordionIconState {
  open: boolean;
  disabled: boolean;
}

/** A node, or a function that receives the item state. */
export type AccordionIcon = ReactNode | ((state: AccordionIconState) => ReactNode);

interface AccordionConfig {
  iconPosition: AccordionIconPosition;
  clickArea: AccordionClickArea;
  disabled: boolean;
  classNames: AccordionClassNames;
  styles: AccordionStyles;
  destroyOnHidden: boolean;
  forceRender: boolean;
  openValues: string[];
}

const DEFAULT_CONFIG: AccordionConfig = {
  iconPosition: "end",
  clickArea: "trigger",
  disabled: false,
  classNames: {},
  styles: {},
  destroyOnHidden: true,
  forceRender: false,
  openValues: [],
};

const AccordionConfigContext = createContext<AccordionConfig>(DEFAULT_CONFIG);

interface AccordionItemConfig {
  value: string;
  disabled: boolean;
}

const AccordionItemConfigContext = createContext<AccordionItemConfig | null>(null);

function partProps(
  part: AccordionPart,
  baseClass: string,
  config: AccordionConfig,
  classNames?: AccordionClassNames,
  partStyles?: AccordionStyles,
  extraClass?: ClassValue,
  extraStyle?: CSSProperties | ((state: never) => CSSProperties | undefined),
) {
  return {
    className: clsx(baseClass, config.classNames[part], classNames?.[part], extraClass),
    style: {
      ...config.styles[part],
      ...partStyles?.[part],
      ...(typeof extraStyle === "object" ? extraStyle : undefined),
    },
  };
}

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
  /** Remove closed panel content from the DOM. Set false to keep it mounted after the first open. */
  destroyOnHidden?: boolean;
  /** Render closed panel content from the first render. */
  forceRender?: boolean;
  /** Classes for the accordion parts. Each part component can add its own. */
  classNames?: AccordionClassNames;
  /** Inline styles for the accordion parts. Each part component can add its own. */
  styles?: AccordionStyles;
}

export type AccordionProps = AccordionOwnProps &
  Omit<ComponentPropsWithRef<typeof BaseAccordion.Root>, keyof AccordionOwnProps>;

export type AccordionItemProps = Omit<
  ComponentPropsWithRef<typeof BaseAccordion.Item>,
  "value" | "disabled"
> & {
  value: string;
  disabled?: boolean;
  classNames?: AccordionClassNames;
  styles?: AccordionStyles;
};

function AccordionItem({
  value,
  disabled,
  className,
  classNames,
  styles: partStyles,
  style,
  children,
  ...props
}: AccordionItemProps) {
  const config = useContext(AccordionConfigContext);
  const itemDisabled = Boolean(disabled);
  const itemConfig = useMemo(() => ({ value, disabled: itemDisabled }), [value, itemDisabled]);
  return (
    <AccordionItemConfigContext.Provider value={itemConfig}>
      <BaseAccordion.Item
        {...partProps("item", styles.item, config, classNames, partStyles, className, style)}
        value={value}
        disabled={disabled}
        {...props}
      >
        {children}
      </BaseAccordion.Item>
    </AccordionItemConfigContext.Provider>
  );
}

export interface AccordionTriggerProps
  extends ComponentPropsWithRef<typeof BaseAccordion.Trigger> {
  /** Node or function that replaces the default chevron. The function gets `open` and `disabled`. */
  icon?: AccordionIcon;
  /** Icon side. Overrides the root `iconPosition`. */
  iconPosition?: AccordionIconPosition;
  /** Hide the icon and keep the trigger label only. */
  hideIcon?: boolean;
  /** Content at the end of the header. It sits outside the trigger button. */
  extra?: ReactNode;
  /** Click area for this trigger. Overrides the root `clickArea`. */
  clickArea?: AccordionClickArea;
  classNames?: AccordionClassNames;
  styles?: AccordionStyles;
}

const INTERACTIVE_SELECTOR =
  "button, a, input, select, textarea, label, [role='button'], [contenteditable='true']";

function AccordionTrigger({
  icon,
  iconPosition,
  hideIcon = false,
  extra,
  clickArea,
  classNames,
  styles: partStyles,
  className,
  style,
  children,
  ...props
}: AccordionTriggerProps) {
  const config = useContext(AccordionConfigContext);
  const item = useContext(AccordionItemConfigContext);
  const area = clickArea ?? config.clickArea;
  const position = iconPosition ?? config.iconPosition;
  const disabled = Boolean(props.disabled ?? item?.disabled ?? config.disabled);
  const open = item ? config.openValues.includes(item.value) : false;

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

  const resolvedIcon = typeof icon === "function" ? icon({ open, disabled }) : icon;

  const iconNode = hideIcon ? null : (
    <span
      {...partProps("icon", styles.chevron, config, classNames, partStyles)}
      data-kx-accordion-icon=""
      aria-hidden="true"
    >
      {resolvedIcon ?? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </span>
  );

  return (
    <BaseAccordion.Header
      {...partProps("header", styles.header, config, classNames, partStyles)}
      data-kx-click-area={area}
      onClickCapture={iconOnlyClick ? handleHeaderClickCapture : undefined}
      onClick={area === "header" ? handleHeaderClick : undefined}
    >
      <BaseAccordion.Trigger
        data-kx-accordion-trigger=""
        {...partProps("trigger", styles.trigger, config, classNames, partStyles, className, style)}
        {...props}
      >
        {position === "start" && iconNode}
        <span {...partProps("content", styles.triggerContent, config, classNames, partStyles)}>
          {children}
        </span>
        {position === "end" && iconNode}
      </BaseAccordion.Trigger>
      {extra != null && (
        <span {...partProps("extra", styles.extra, config, classNames, partStyles)}>
          {extra}
        </span>
      )}
    </BaseAccordion.Header>
  );
}

export interface AccordionPanelProps
  extends ComponentPropsWithRef<typeof BaseAccordion.Panel> {
  /** Overrides the root `destroyOnHidden` for this panel. */
  destroyOnHidden?: boolean;
  /** Overrides the root `forceRender` for this panel. */
  forceRender?: boolean;
  classNames?: AccordionClassNames;
  styles?: AccordionStyles;
}

function AccordionPanel({
  className,
  classNames,
  styles: partStyles,
  destroyOnHidden,
  forceRender,
  keepMounted,
  style,
  children,
  ...props
}: AccordionPanelProps) {
  const config = useContext(AccordionConfigContext);
  const item = useContext(AccordionItemConfigContext);
  const open = item ? config.openValues.includes(item.value) : false;
  const [hasOpened, setHasOpened] = useState(open);

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  const resolvedDestroy = destroyOnHidden ?? config.destroyOnHidden;
  const resolvedForce = forceRender ?? config.forceRender;
  const resolvedKeepMounted =
    keepMounted ?? (resolvedForce || (!resolvedDestroy && hasOpened) ? true : undefined);

  return (
    <BaseAccordion.Panel
      {...partProps("panel", styles.panel, config, classNames, partStyles, className, style)}
      keepMounted={resolvedKeepMounted}
      {...props}
    >
      <div {...partProps("panelContent", styles.panelInner, config, classNames, partStyles)}>
        {children}
      </div>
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
    destroyOnHidden,
    forceRender,
    classNames,
    styles: partStyles,
    className,
    style,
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
    destroyOnHidden: true,
    forceRender: false,
  });

  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(defaultValue ?? []);
  const openValues = isControlled ? value : uncontrolledValue;

  const handleValueChange = (next: string[], details: AccordionRootChangeEventDetails) => {
    onValueChange?.(next, details);
    if (!isControlled && !details.isCanceled) setUncontrolledValue(next);
  };

  const config: AccordionConfig = useMemo(
    () => ({
      iconPosition,
      clickArea,
      disabled,
      classNames: classNames ?? {},
      styles: partStyles ?? {},
      destroyOnHidden,
      forceRender,
      openValues,
    }),
    [iconPosition, clickArea, disabled, classNames, partStyles, destroyOnHidden, forceRender, openValues],
  );

  return (
    <BaseAccordion.Root
      data-kx-accordion-root=""
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      dir={dir}
      className={clsx(
        styles.root,
        styles[`variant-${variant}`],
        separated && styles.separated,
        filled && styles.filled,
        hoverable && styles.hoverable,
        color && styles.hasColor,
        color && styles[`color-${color}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        config.classNames.root,
        className,
      )}
      style={{ ...config.styles.root, ...style }}
      {...props}
      onKeyDown={(event) => {
        handleArrowKeys(event);
        props.onKeyDown?.(event);
      }}
    >
      <AccordionConfigContext.Provider value={config}>{children}</AccordionConfigContext.Provider>
    </BaseAccordion.Root>
  );
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});
