import { Menu as BaseMenu } from "@base-ui/react/menu";
import { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
import clsx from "clsx";
import {
  useEffect,
  useLayoutEffect,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import type { PartStyleProps, Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps, usePortalContainer, useTheme } from "../ThemeProvider";
import { needsDarkForeground, relativeLuminance } from "../../utils/color";
import styles from "./Menu.module.css";
import { useOverlayScrollLockCompensation } from "../../internal/useOverlayScrollLockCompensation";

export type MenuSide = "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
export type MenuAlign = "start" | "center" | "end";
export type MenuRadius = Radius;
export type MenuSize = Size;
export type MenuItemColor = SemanticColor;
export type MenuBg = SemanticColor;
export type MenuVariant = "solid" | "subtle";
export type MenuPart = "positioner" | "popup";
export type MenuValue = string | number;

export interface MenuProps extends Pick<
  BaseMenu.Root.Props,
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "modal"
  | "loopFocus"
  | "disabled"
  | "highlightItemOnHover"
> {
  dir?: "ltr" | "rtl";
  children?: ReactNode;
}

function MenuRoot({ dir, children, ...props }: MenuProps) {
  useOverlayScrollLockCompensation(usePortalContainer());
  const inherited = useDirection();
  return (
    <DirectionProvider direction={dir ?? inherited}>
      <BaseMenu.Root {...props}>{children}</BaseMenu.Root>
    </DirectionProvider>
  );
}

export interface MenuTriggerProps extends Pick<
  BaseMenu.Trigger.Props,
  "disabled" | "openOnHover" | "delay" | "closeDelay" | "id"
> {
  children: ReactElement;
}

function MenuTrigger({ children, ...props }: MenuTriggerProps) {
  return <BaseMenu.Trigger {...props} render={children} />;
}

export interface MenuContentProps extends PartStyleProps<MenuPart> {
  bg?: MenuBg;
  variant?: MenuVariant;
  side?: MenuSide;
  align?: MenuAlign;
  sideOffset?: number;
  alignOffset?: number;
  radius?: MenuRadius;
  size?: MenuSize;
  minWidth?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  matchTriggerWidth?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
  children?: ReactNode;
}

function dimension(value: string | number) {
  return typeof value === "number" ? Math.max(0, value) + "px" : value;
}

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function MenuContent(rawProps: MenuContentProps) {
  const {
    bg,
    variant,
    side,
    align,
    sideOffset,
    alignOffset,
    radius,
    size,
    minWidth,
    maxWidth,
    maxHeight,
    matchTriggerWidth,
    className,
    classNames,
    style,
    styles: partStyles,
    children,
    ...a11y
  } = useComponentProps("Menu", rawProps, {
    bg: "neutral",
    variant: "solid",
    align: "start",
    sideOffset: 6,
    alignOffset: 0,
    radius: "md",
    size: "md",
    minWidth: 180,
    maxWidth: 360,
    maxHeight: 320,
    matchTriggerWidth: false,
  });
  const portalContainer = usePortalContainer();
  const direction = useDirection();
  const { theme, colors } = useTheme();
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const [onColor, setOnColor] = useState<string | undefined>();
  const chromaticSolid = bg !== "neutral" && variant === "solid";
  useIsomorphicLayoutEffect(() => {
    if (!chromaticSolid || !popup) {
      setOnColor(undefined);
      return;
    }
    const luminance = relativeLuminance(getComputedStyle(popup).backgroundColor);
    setOnColor(
      luminance === null ? undefined : needsDarkForeground(luminance) ? "#000000" : "#ffffff",
    );
  }, [
    chromaticSolid,
    popup,
    bg,
    theme,
    colors,
    style,
    partStyles?.popup,
    className,
    classNames?.popup,
  ]);
  const foreground = onColor ?? (theme === "light" ? "#ffffff" : "#000000");
  const accent = bg === "neutral" ? "var(--kx-surface)" : "var(--kx-" + bg + ")";
  const popupStyle = {
    "--kx-menu-panel-accent": accent,
    "--kx-menu-on": foreground,
    "--kx-menu-hover-end": foreground === "#000000" ? "#ffffff" : "#000000",
    "--kx-menu-min": dimension(minWidth),
    "--kx-menu-max": dimension(maxWidth),
    "--kx-menu-height": dimension(maxHeight),
    ...style,
    ...partStyles?.popup,
  } as CSSProperties;

  return (
    <BaseMenu.Portal container={portalContainer ?? undefined}>
      <BaseMenu.Positioner
        dir={direction}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className={clsx(styles.positioner, classNames?.positioner)}
        style={partStyles?.positioner}
      >
        <BaseMenu.Popup
          {...a11y}
          ref={chromaticSolid ? setPopup : undefined}
          className={clsx(
            styles.popup,
            styles[`size-${size}`],
            styles[`radius-${radius}`],
            matchTriggerWidth && styles.matchTrigger,
            className,
            classNames?.popup,
          )}
          data-size={size}
          data-bg={bg}
          data-variant={variant}
          style={popupStyle}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

interface MenuItemAppearance {
  color?: MenuItemColor;
  danger?: boolean;
  icon?: ReactNode;
  shortcut?: ReactNode;
  description?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

type AppearanceContent = Pick<MenuItemAppearance, "icon" | "shortcut" | "description" | "children">;

function ItemContent({
  icon,
  shortcut,
  description,
  children,
  indicator,
  trailing,
}: AppearanceContent & {
  indicator?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <>
      {indicator && (
        <span className={styles.indicator} aria-hidden="true">
          {indicator}
        </span>
      )}
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.labelText}>
        <span>{children}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      {shortcut && (
        <span className={styles.shortcut} aria-hidden="true">
          {shortcut}
        </span>
      )}
      {trailing}
    </>
  );
}
function itemColor(color: MenuItemColor | undefined, danger: boolean | undefined): MenuItemColor {
  return color ?? (danger ? "danger" : "neutral");
}

type ItemBehavior = Pick<
  BaseMenu.Item.Props,
  "onClick" | "disabled" | "label" | "closeOnClick" | "id" | "aria-label" | "aria-describedby"
>;

export interface MenuItemProps extends ItemBehavior, MenuItemAppearance {}

function MenuItem({
  color,
  danger,
  icon,
  shortcut,
  description,
  className,
  children,
  ...props
}: MenuItemProps) {
  return (
    <BaseMenu.Item
      {...props}
      data-color={itemColor(color, danger)}
      className={clsx(styles.item, className)}
    >
      <ItemContent icon={icon} shortcut={shortcut} description={description}>
        {children}
      </ItemContent>
    </BaseMenu.Item>
  );
}

export interface MenuLinkItemProps
  extends
    MenuItemAppearance,
    Pick<
      BaseMenu.LinkItem.Props,
      | "href"
      | "target"
      | "rel"
      | "download"
      | "onClick"
      | "closeOnClick"
      | "label"
      | "id"
      | "aria-label"
    > {}

function MenuLinkItem({
  color,
  danger,
  icon,
  shortcut,
  description,
  className,
  children,
  closeOnClick = true,
  ...props
}: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem
      {...props}
      closeOnClick={closeOnClick}
      data-color={itemColor(color, danger)}
      className={clsx(styles.item, className)}
    >
      <ItemContent icon={icon} shortcut={shortcut} description={description}>
        {children}
      </ItemContent>
    </BaseMenu.LinkItem>
  );
}

export interface MenuCheckboxItemProps
  extends
    MenuItemProps,
    Pick<BaseMenu.CheckboxItem.Props, "checked" | "defaultChecked" | "onCheckedChange"> {}

function MenuCheckboxItem({
  color,
  danger,
  icon,
  shortcut,
  description,
  className,
  children,
  ...props
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      {...props}
      data-color={itemColor(color, danger)}
      className={clsx(styles.item, className)}
    >
      <ItemContent
        icon={icon}
        shortcut={shortcut}
        description={description}
        indicator={
          <BaseMenu.CheckboxItemIndicator className={styles.check}>
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 8 3 3 7-7" />
            </svg>
          </BaseMenu.CheckboxItemIndicator>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.CheckboxItem>
  );
}

export interface MenuRadioGroupProps {
  value?: MenuValue;
  defaultValue?: MenuValue;
  onValueChange?: (value: MenuValue, eventDetails: BaseMenu.RadioGroup.ChangeEventDetails) => void;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
  children?: ReactNode;
}

function MenuRadioGroup(props: MenuRadioGroupProps) {
  return <BaseMenu.RadioGroup {...props} />;
}

export interface MenuRadioItemProps extends MenuItemProps {
  value: MenuValue;
}

function MenuRadioItem({
  color,
  danger,
  icon,
  shortcut,
  description,
  className,
  children,
  ...props
}: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      {...props}
      data-color={itemColor(color, danger)}
      className={clsx(styles.item, className)}
    >
      <ItemContent
        icon={icon}
        shortcut={shortcut}
        description={description}
        indicator={<BaseMenu.RadioItemIndicator className={styles.radioDot} />}
      >
        {children}
      </ItemContent>
    </BaseMenu.RadioItem>
  );
}

function MenuSeparator({ className, ...props }: { className?: string; style?: CSSProperties }) {
  return <BaseMenu.Separator {...props} className={clsx(styles.separator, className)} />;
}

function MenuGroup(props: { children?: ReactNode; className?: string; "aria-label"?: string }) {
  return <BaseMenu.Group {...props} />;
}

function MenuLabel({
  className,
  children,
  ...props
}: {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <BaseMenu.GroupLabel {...props} className={clsx(styles.groupLabel, className)}>
      {children}
    </BaseMenu.GroupLabel>
  );
}

export interface MenuSubProps extends Pick<
  BaseMenu.SubmenuRoot.Props,
  "open" | "defaultOpen" | "onOpenChange" | "disabled" | "loopFocus" | "closeParentOnEsc"
> {
  children?: ReactNode;
}

function MenuSub(props: MenuSubProps) {
  return <BaseMenu.SubmenuRoot {...props} />;
}

export interface MenuSubTriggerProps
  extends
    MenuItemAppearance,
    Pick<
      BaseMenu.SubmenuTrigger.Props,
      "disabled" | "label" | "openOnHover" | "delay" | "closeDelay" | "onClick"
    > {}

function MenuSubTrigger({
  color,
  danger,
  icon,
  shortcut,
  description,
  className,
  children,
  ...props
}: MenuSubTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      {...props}
      data-color={itemColor(color, danger)}
      className={clsx(styles.item, className)}
    >
      <ItemContent
        icon={icon}
        shortcut={shortcut}
        description={description}
        trailing={
          <span className={styles.chevron} aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        }
      >
        {children}
      </ItemContent>
    </BaseMenu.SubmenuTrigger>
  );
}

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Separator: MenuSeparator,
  Group: MenuGroup,
  Label: MenuLabel,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
});
