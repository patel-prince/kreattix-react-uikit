import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsRootChangeEventDetails } from "@base-ui/react/tabs";
import { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
import clsx from "clsx";
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type ReactNode,
  type RefObject,
  type MouseEvent,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { mergeRefs } from "../../utils/refs";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Tabs.module.css";

export type TabsVariant =
  | "underline"
  | "soft"
  | "pill"
  | "enclosed"
  | "enclosed-soft"
  | "segmented";
export type TabsColor = SemanticColor;
export type TabsSize = Size;
export type TabsRadius = Radius;
export type TabsOrientation = "horizontal" | "vertical";
export type TabsAlign = "start" | "center" | "end";
export type TabsOverflow = "scroll" | "wrap";
export type TabsValue = string | number;
export type TabsSelection = TabsValue | null;
export type TabsCloseEvent = MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLElement>;

export interface TabsOwnProps {
  value?: TabsSelection;
  defaultValue?: TabsSelection;
  onValueChange?: (value: TabsSelection, eventDetails: TabsRootChangeEventDetails) => void;
  variant?: TabsVariant;
  color?: TabsColor;
  size?: TabsSize;
  radius?: TabsRadius;
  orientation?: TabsOrientation;
  fullWidth?: boolean;
  dir?: "ltr" | "rtl";
}
export type TabsProps = TabsOwnProps &
  Omit<ComponentPropsWithRef<typeof BaseTabs.Root>, keyof TabsOwnProps>;

interface TabsAppearance {
  variant: TabsVariant;
  size: TabsSize;
  orientation: TabsOrientation;
  fullWidth: boolean;
  colored: boolean;
}
const CloseOverlay = createContext<HTMLDivElement | null>(null);
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const Appearance = createContext<TabsAppearance>({
  variant: "underline",
  size: "md",
  orientation: "horizontal",
  fullWidth: false,
  colored: false,
});

function appearanceAttributes(a: TabsAppearance) {
  return {
    "data-variant": a.variant,
    "data-size": a.size,
    "data-kx-orientation": a.orientation,
    "data-full-width": a.fullWidth ? "true" : undefined,
    "data-colored": a.colored ? "true" : undefined,
  };
}

export type TabsListProps = ComponentPropsWithRef<typeof BaseTabs.List> & {
  align?: TabsAlign;
  /** Horizontal tab overflow behavior. Vertical tabs always scroll. */
  overflow?: TabsOverflow;
  /** Reveal a newly selected tab within a scrollable list, without scrolling the page. */
  scrollToActive?: boolean;
  addable?: boolean;
  onAdd?: (event: MouseEvent<HTMLButtonElement>) => void;
  addLabel?: string;
  addDisabled?: boolean;
};

function TabsList({
  className,
  children,
  align = "start",
  overflow = "scroll",
  scrollToActive = true,
  addable = false,
  onAdd,
  addLabel = "Add tab",
  addDisabled = false,
  ref,
  ...props
}: TabsListProps) {
  const appearance = useContext(Appearance);
  const wrapping = overflow === "wrap" && appearance.orientation === "horizontal";
  const hasList = !addable || Children.count(children) > 0;
  const listRef = useRef<HTMLDivElement>(null);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  const combinedRef = useMemo(() => mergeRefs(listRef, ref), [ref]);
  useEffect(() => {
    const list = listRef.current;
    if (wrapping || !scrollToActive || !list || typeof list.scrollBy !== "function") return;
    let frame = 0;
    const reveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const active = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
        if (!active) return;
        const viewport = list.getBoundingClientRect();
        const tab = active.getBoundingClientRect();
        if (appearance.orientation === "horizontal" && list.scrollWidth > list.clientWidth) {
          const dx =
            tab.left < viewport.left
              ? tab.left - viewport.left
              : tab.right > viewport.right
                ? tab.right - viewport.right
                : 0;
          if (Math.abs(dx) > 1) list.scrollBy({ left: dx, behavior: "auto" });
        } else if (appearance.orientation === "vertical" && list.scrollHeight > list.clientHeight) {
          const dy =
            tab.top < viewport.top
              ? tab.top - viewport.top
              : tab.bottom > viewport.bottom
                ? tab.bottom - viewport.bottom
                : 0;
          if (Math.abs(dy) > 1) list.scrollBy({ top: dy, behavior: "auto" });
        }
      });
    };
    const observer = new MutationObserver(reveal);
    observer.observe(list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-selected"],
    });
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(reveal) : undefined;
    resize?.observe(list);
    reveal();
    return () => {
      observer.disconnect();
      resize?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [appearance.orientation, scrollToActive, wrapping, hasList]);

  // Close buttons are rendered beside, rather than inside, the ARIA tablist.
  // One observer keeps their positions synchronized with scrolling and resizing.
  useEffect(() => {
    const list = listRef.current;
    if (!overlay || !list || !list.querySelector("[data-closable=true]")) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => overlay.dispatchEvent(new Event("tabs-close-layout")));
    };
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : undefined;
    const observeTabs = () => {
      resize?.disconnect();
      resize?.observe(list);
      list.querySelectorAll("[role=tab]").forEach((tab) => resize?.observe(tab));
      schedule();
    };
    const observer = new MutationObserver(observeTabs);
    observer.observe(list, { subtree: true, childList: true, characterData: true });
    observeTabs();
    list.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      resize?.disconnect();
      list.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [overlay, hasList, children, appearance.orientation, wrapping]);
  const list = (
    <BaseTabs.List
      {...props}
      ref={combinedRef}
      {...appearanceAttributes(appearance)}
      data-align={align}
      data-overflow={wrapping ? "wrap" : "scroll"}
      className={(state) =>
        clsx(styles.list, typeof className === "function" ? className(state) : className)
      }
    >
      <BaseTabs.Indicator className={styles.indicator} aria-hidden="true" />
      {children}
    </BaseTabs.List>
  );
  return (
    <CloseOverlay.Provider value={overlay}>
      <div
        className={styles.listWithAdd}
        data-kx-orientation={appearance.orientation}
        data-kx-tabs-list-shell=""
      >
        <div className={styles.listViewport}>
          {hasList ? list : null}
          <div className={styles.closeOverlay} ref={setOverlay} />
        </div>
        {addable && (
          <button
            type="button"
            className={styles.addButton}
            data-size={appearance.size}
            data-kx-tabs-add=""
            aria-label={addLabel}
            disabled={addDisabled || !onAdd}
            onClick={onAdd}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        )}
      </div>
    </CloseOverlay.Provider>
  );
}
export interface TabsTabProps extends Omit<
  ComponentPropsWithRef<typeof BaseTabs.Tab>,
  "value" | "disabled"
> {
  value: TabsValue;
  disabled?: boolean;
  icon?: ReactNode;
  endIcon?: ReactNode;
  closable?: boolean;
  onClose?: (value: TabsValue, event: TabsCloseEvent) => void;
  closeLabel?: string;
}
function restoreFocusAfterClose(
  tab: HTMLElement,
  close: () => void,
  closeButton?: HTMLButtonElement,
) {
  const list = tab.closest('[role="tablist"]');
  const wrapper = list?.closest("[data-kx-tabs-list-shell]");
  const tabs = list ? Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]')) : [];
  const index = tabs.indexOf(tab);
  const wasSelected = tab.getAttribute("aria-selected") === "true";
  const active = tab.ownerDocument.activeElement;
  const wasFocused = active === tab || active === closeButton;
  close();
  if (!wasFocused) return;
  requestAnimationFrame(() => {
    if (tab.isConnected) return;
    const remaining = list?.isConnected
      ? Array.from(
          list.querySelectorAll<HTMLElement>(
            '[role="tab"]:not([aria-disabled="true"]):not([disabled])',
          ),
        )
      : [];
    const next =
      (wasSelected
        ? remaining.find((item) => item.getAttribute("aria-selected") === "true")
        : undefined) ??
      remaining[Math.min(index, remaining.length - 1)] ??
      wrapper?.querySelector<HTMLElement>("[data-kx-tabs-add]:not([disabled])");
    next?.focus();
  });
}

function CloseControl({
  overlay,
  tabRef,
  label,
  disabled,
  onClose,
}: {
  overlay: HTMLDivElement;
  tabRef: RefObject<HTMLElement | null>;
  label: string;
  disabled?: boolean;
  onClose: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useIsomorphicLayoutEffect(() => {
    const position = () => {
      const tab = tabRef.current,
        button = ref.current;
      if (!tab || !button) return;
      const box = tab.getBoundingClientRect(),
        host = overlay.getBoundingClientRect();
      const list = tab.closest('[role="tablist"]')?.getBoundingClientRect();
      if (!list) return;
      const width = button.offsetWidth;
      const left = getComputedStyle(tab).direction === "rtl" ? box.left + 4 : box.right - width - 4;
      const top = box.top + (box.height - button.offsetHeight) / 2;
      button.style.left = left - host.left + "px";
      button.style.top = top - host.top + "px";
      button.style.visibility =
        left + width > list.left &&
        left < list.right &&
        top + button.offsetHeight > list.top &&
        top < list.bottom
          ? "visible"
          : "hidden";
    };
    position();
    overlay.addEventListener("tabs-close-layout", position);
    return () => overlay.removeEventListener("tabs-close-layout", position);
  });
  return createPortal(
    <button
      ref={ref}
      type="button"
      tabIndex={-1}
      disabled={disabled}
      className={styles.closeButton}
      data-kx-tabs-close=""
      aria-label={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClose}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6 6 18 18M18 6 6 18" />
      </svg>
    </button>,
    overlay,
  );
}

function TabsTab({
  value,
  disabled,
  icon,
  endIcon,
  closable = false,
  onClose,
  closeLabel,
  onKeyDown,
  className,
  children,
  ref,
  ...props
}: TabsTabProps) {
  const appearance = useContext(Appearance);
  const overlay = useContext(CloseOverlay);
  const tabRef = useRef<HTMLElement>(null);
  const combinedRef = useMemo(() => mergeRefs(tabRef, ref), [ref]);
  const canClose = closable && Boolean(onClose);
  const label =
    closeLabel ??
    "Close " + (typeof children === "string" ? children : (props["aria-label"] ?? value));
  return (
    <>
      <BaseTabs.Tab
        {...props}
        ref={combinedRef}
        value={value}
        disabled={disabled}
        {...appearanceAttributes(appearance)}
        data-closable={canClose ? "true" : undefined}
        aria-keyshortcuts={
          canClose && !disabled
            ? [props["aria-keyshortcuts"], "Delete"].filter(Boolean).join(" ")
            : props["aria-keyshortcuts"]
        }
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented && canClose && !disabled && event.key === "Delete") {
            event.preventDefault();
            event.stopPropagation();
            restoreFocusAfterClose(event.currentTarget, () => onClose?.(value, event));
          }
        }}
        className={(state) =>
          clsx(
            styles.tab,
            canClose && styles.closableTab,
            typeof className === "function" ? className(state) : className,
          )
        }
      >
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <span className={styles.label}>{children}</span>
        {endIcon && (
          <span className={styles.icon} aria-hidden="true">
            {endIcon}
          </span>
        )}
      </BaseTabs.Tab>
      {canClose && overlay && (
        <CloseControl
          overlay={overlay}
          tabRef={tabRef}
          label={label}
          disabled={disabled}
          onClose={(event) => {
            event.stopPropagation();
            if (tabRef.current)
              restoreFocusAfterClose(
                tabRef.current,
                () => onClose?.(value, event),
                event.currentTarget,
              );
          }}
        />
      )}
    </>
  );
}
export type TabsPanelProps = Omit<ComponentPropsWithRef<typeof BaseTabs.Panel>, "value"> & {
  value: TabsValue;
};
function TabsPanel({ value, className, children, ...props }: TabsPanelProps) {
  const appearance = useContext(Appearance);
  return (
    <BaseTabs.Panel
      {...props}
      value={value}
      data-kx-orientation={appearance.orientation}
      data-variant={appearance.variant}
      className={(state) =>
        clsx(styles.panel, typeof className === "function" ? className(state) : className)
      }
    >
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
    dir,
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
  const inherited = useDirection();
  const direction = dir ?? inherited;
  const appearance = useMemo<TabsAppearance>(
    () => ({ variant, size, orientation, fullWidth, colored: color !== undefined }),
    [variant, size, orientation, fullWidth, color],
  );
  return (
    <DirectionProvider direction={direction}>
      <Appearance.Provider value={appearance}>
        <BaseTabs.Root
          {...props}
          dir={direction}
          value={value}
          defaultValue={defaultValue}
          onValueChange={(next, details) => onValueChange?.(next as TabsSelection, details)}
          orientation={orientation}
          {...appearanceAttributes(appearance)}
          className={(state) =>
            clsx(
              styles.root,
              color && styles[`color-${color}`],
              styles[`radius-${radius}`],
              styles[`orientation-${orientation}`],
              typeof className === "function" ? className(state) : className,
            )
          }
        >
          {children}
        </BaseTabs.Root>
      </Appearance.Provider>
    </DirectionProvider>
  );
}
export const Tabs = Object.assign(TabsRoot, { List: TabsList, Tab: TabsTab, Panel: TabsPanel });
