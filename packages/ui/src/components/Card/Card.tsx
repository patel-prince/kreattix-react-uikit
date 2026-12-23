import clsx from "clsx";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  CSSProperties,
  ElementType,
  KeyboardEvent as ReactKeyboardEvent,
  ReactElement,
  ReactNode,
} from "react";
import { Box, type BoxProps, type BoxRadius, type BoxShadow } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Card.module.css";

export type CardVariant = "outlined" | "filled" | "ghost";
export type CardElevation = BoxShadow;
export type CardPadding = "none" | "sm" | "md" | "lg";
export type CardSize = "small" | "medium" | "large";
export type CardTabBarExtra = ReactNode | { left?: ReactNode; right?: ReactNode };
export type CardPart =
  | "root"
  | "header"
  | "body"
  | "footer"
  | "cover"
  | "actions"
  | "meta"
  | "grid"
  | "title"
  | "subtitle"
  | "description"
  | "extra"
  | "avatar"
  | "skeleton"
  | "tabs"
  | "tabList"
  | "tab"
  | "tabExtra"
  | "tabPanel";

export type CardClassNames = Partial<Record<CardPart, string>>;
export type CardStyles = Partial<Record<CardPart, CSSProperties>>;

export interface CardTabItem {
  /** Unique key for the tab. */
  key: string;
  /** Tab label. `label` also works. */
  tab?: ReactNode;
  /** Tab label alias. */
  label?: ReactNode;
  /** Panel content. When set, Card renders the active tab content in a panel. */
  content?: ReactNode;
  disabled?: boolean;
}

export interface CardOwnProps {
  variant?: CardVariant;
  elevation?: CardElevation;
  /** Size preset. Sets the padding: small 12px, medium 16px, large 24px. An explicit `padding` wins. */
  size?: CardSize;
  padding?: CardPadding;
  radius?: BoxRadius;
  hoverable?: boolean;
  divided?: boolean;
  fullWidth?: boolean;
  bordered?: boolean;
  /** Media shown at the top of the card, above the content. */
  cover?: ReactNode;
  /** Actions shown in a row at the bottom of the card. */
  actions?: ReactNode[];
  /** Show a skeleton in place of the content while data loads. */
  loading?: boolean;
  /** Number of skeleton lines. The default is 3. */
  loadingRows?: number;
  /** Tabs shown in the card. */
  tabs?: CardTabItem[];
  /** Ant Design alias for `tabs`. */
  tabList?: CardTabItem[];
  /** Controlled active tab key. */
  activeTabKey?: string;
  /** Initial active tab key when uncontrolled. */
  defaultActiveTabKey?: string;
  /** Runs when the active tab changes. */
  onTabChange?: (key: string) => void;
  /** Header title shortcut. Used when the card has no `Card.Header` child. */
  title?: ReactNode;
  /** Header subtitle shortcut. Used when the card has no `Card.Header` child. */
  subtitle?: ReactNode;
  /** Header extra shortcut. Used when the card has no `Card.Header` child. */
  extra?: ReactNode;
  /** Content shown at the end of the tab bar, or on both sides with `{ left, right }`. */
  tabBarExtraContent?: CardTabBarExtra;
  /** Space between tabs in pixels. */
  tabBarGutter?: number;
  /** Accessible name for the tab list. The default is "Card tabs". */
  tabsLabel?: string;
  /** Classes for the card parts. */
  classNames?: CardClassNames;
  /** Inline styles for the card parts. */
  styles?: CardStyles;
}

export type CardProps<T extends ElementType = "div"> = CardOwnProps &
  Omit<BoxProps<T>, keyof CardOwnProps>;

interface CardStyleContextValue {
  classNames?: CardClassNames;
  styles?: CardStyles;
}

const CardStyleContext = createContext<CardStyleContextValue>({});

function useCardStyles() {
  return useContext(CardStyleContext);
}

export interface CardHeaderOwnProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  avatar?: ReactNode;
  extra?: ReactNode;
}

export type CardHeaderProps<T extends ElementType = "div"> = CardHeaderOwnProps &
  Omit<BoxProps<T>, keyof CardHeaderOwnProps>;

function CardHeader<T extends ElementType = "div">(rawProps: CardHeaderProps<T>) {
  const { title, subtitle, avatar, extra, className, style, children, ...props } =
    rawProps as CardHeaderProps<"div">;
  const { classNames, styles: partStyles } = useCardStyles();
  const structured =
    title !== undefined ||
    subtitle !== undefined ||
    avatar !== undefined ||
    extra !== undefined;

  return (
    <Box
      className={clsx(styles.header, classNames?.header, className)}
      style={{ ...partStyles?.header, ...style }}
      data-kx-card-header=""
      {...(props as BoxProps<"div">)}
    >
      {structured ? (
        <>
          {avatar !== undefined && (
            <span
              className={clsx(styles.avatar, classNames?.avatar)}
              style={partStyles?.avatar}
            >
              {avatar}
            </span>
          )}
          <div className={styles.headerContent}>
            {title !== undefined && (
              <div
                className={clsx(styles.title, classNames?.title)}
                style={partStyles?.title}
              >
                {title}
              </div>
            )}
            {subtitle !== undefined && (
              <div
                className={clsx(styles.subtitle, classNames?.subtitle)}
                style={partStyles?.subtitle}
              >
                {subtitle}
              </div>
            )}
          </div>
          {extra !== undefined && (
            <div
              className={clsx(styles.extra, classNames?.extra)}
              style={partStyles?.extra}
            >
              {extra}
            </div>
          )}
          {children}
        </>
      ) : (
        children
      )}
    </Box>
  );
}

function CardBody<T extends ElementType = "div">({ className, style, ...props }: BoxProps<T>) {
  const { classNames, styles: partStyles } = useCardStyles();
  return (
    <Box
      className={clsx(styles.body, classNames?.body, className)}
      style={{ ...partStyles?.body, ...style }}
      data-kx-card-body=""
      {...(props as BoxProps<"div">)}
    />
  );
}

function CardFooter<T extends ElementType = "div">({ className, style, ...props }: BoxProps<T>) {
  const { classNames, styles: partStyles } = useCardStyles();
  return (
    <Box
      className={clsx(styles.footer, classNames?.footer, className)}
      style={{ ...partStyles?.footer, ...style }}
      data-kx-card-footer=""
      {...(props as BoxProps<"div">)}
    />
  );
}

function CardActions<T extends ElementType = "div">({ className, style, ...props }: BoxProps<T>) {
  const { classNames, styles: partStyles } = useCardStyles();
  return (
    <Box
      className={clsx(styles.footer, styles.actions, classNames?.actions, className)}
      style={{ ...partStyles?.actions, ...style }}
      data-kx-card-actions=""
      {...(props as BoxProps<"div">)}
    />
  );
}

export interface CardMetaOwnProps {
  avatar?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
}

export type CardMetaProps<T extends ElementType = "div"> = CardMetaOwnProps &
  Omit<BoxProps<T>, keyof CardMetaOwnProps>;

function CardMeta<T extends ElementType = "div">(rawProps: CardMetaProps<T>) {
  const { avatar, title, description, className, style, children, ...props } =
    rawProps as CardMetaProps<"div">;
  const { classNames, styles: partStyles } = useCardStyles();
  return (
    <Box
      className={clsx(styles.meta, classNames?.meta, className)}
      style={{ ...partStyles?.meta, ...style }}
      data-kx-card-meta=""
      {...(props as BoxProps<"div">)}
    >
      {avatar !== undefined && (
        <span className={clsx(styles.avatar, classNames?.avatar)} style={partStyles?.avatar}>
          {avatar}
        </span>
      )}
      <div className={styles.metaContent}>
        {title !== undefined && (
          <div className={clsx(styles.title, classNames?.title)} style={partStyles?.title}>
            {title}
          </div>
        )}
        {description !== undefined && (
          <div
            className={clsx(styles.description, classNames?.description)}
            style={partStyles?.description}
          >
            {description}
          </div>
        )}
        {children}
      </div>
    </Box>
  );
}

export interface CardCoverOwnProps {
  /** Image source. Without `src`, the children render inside the cover area. */
  src?: string;
  alt?: string;
  srcSet?: string;
  sizes?: string;
  /** CSS object-position for the image. */
  objectPosition?: string;
}

export type CardCoverProps<T extends ElementType = "div"> = CardCoverOwnProps &
  Omit<BoxProps<T>, keyof CardCoverOwnProps>;

function CardCover<T extends ElementType = "div">(rawProps: CardCoverProps<T>) {
  const { src, alt = "", srcSet, sizes, objectPosition, className, style, children, ...props } =
    rawProps as CardCoverProps<"div">;
  const { classNames, styles: partStyles } = useCardStyles();
  return (
    <Box
      className={clsx(styles.cover, classNames?.cover, className)}
      style={{ ...partStyles?.cover, ...style }}
      data-kx-card-cover=""
      {...(props as BoxProps<"div">)}
    >
      {src ? (
        <img
          className={styles.coverImage}
          src={src}
          alt={alt}
          srcSet={srcSet}
          sizes={sizes}
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : (
        children
      )}
    </Box>
  );
}

export interface CardGridOwnProps {
  /** Column span from 1 to 12. The default is 4 (one third). */
  span?: number;
  /** Change the background on hover. The default is true. */
  hoverable?: boolean;
}

export type CardGridProps<T extends ElementType = "div"> = CardGridOwnProps &
  Omit<BoxProps<T>, keyof CardGridOwnProps>;

function CardGrid<T extends ElementType = "div">(rawProps: CardGridProps<T>) {
  const { span = 4, hoverable = true, className, style, ...props } = rawProps as CardGridProps<"div">;
  const { classNames, styles: partStyles } = useCardStyles();
  const clamped = Math.min(12, Math.max(1, span));
  return (
    <Box
      className={clsx(styles.gridItem, hoverable && styles.gridHover, classNames?.grid, className)}
      style={{ width: `${(clamped / 12) * 100}%`, ...partStyles?.grid, ...style }}
      data-kx-card-grid=""
      {...(props as BoxProps<"div">)}
    />
  );
}

function isCardHeader(child: ReactNode) {
  return isValidElement(child) && (child.type as unknown) === (CardHeader as unknown);
}

const SIZE_PADDING: Record<CardSize, CardPadding> = {
  small: "sm",
  medium: "md",
  large: "lg",
};

function isTabBarExtraObject(
  value: CardTabBarExtra,
): value is { left?: ReactNode; right?: ReactNode } {
  return (
    typeof value === "object" &&
    value !== null &&
    !isValidElement(value) &&
    ("left" in value || "right" in value)
  );
}

function CardRoot<T extends ElementType = "div">(rawProps: CardProps<T>) {
  const {
    variant,
    elevation,
    size,
    padding,
    radius,
    hoverable,
    divided,
    fullWidth,
    bordered,
    cover,
    actions,
    loading,
    loadingRows,
    tabs,
    tabList,
    activeTabKey,
    defaultActiveTabKey,
    onTabChange,
    tabBarExtraContent,
    tabBarGutter,
    tabsLabel,
    title,
    subtitle,
    extra,
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Card", rawProps as CardProps<"div">, {
    variant: "outlined",
    elevation: "none",
    size: "medium",
    radius: "lg",
    hoverable: false,
    divided: true,
    fullWidth: false,
    loading: false,
    loadingRows: 3,
    tabsLabel: "Card tabs",
  });

  const ctx = useMemo(
    () => ({ classNames, styles: partStyles }),
    [classNames, partStyles],
  );

  const resolvedPadding = padding ?? SIZE_PADDING[size];
  const tabItems = tabs ?? tabList ?? [];
  const hasTabs = tabItems.length > 0;
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const [internalTabKey, setInternalTabKey] = useState<string | undefined>(defaultActiveTabKey);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeItem =
    tabItems.find((item) => item.key === (activeTabKey ?? internalTabKey) && !item.disabled) ??
    tabItems.find((item) => !item.disabled);
  const activeIndex = activeItem ? tabItems.indexOf(activeItem) : -1;

  const selectTab = (item: CardTabItem) => {
    if (item.key === activeItem?.key) return;
    setInternalTabKey(item.key);
    onTabChange?.(item.key);
  };

  const focusTab = (index: number) => {
    tabRefs.current[index]?.focus();
    selectTab(tabItems[index]);
  };

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const { key } = event;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") {
      return;
    }
    const enabled = tabItems.flatMap((item, itemIndex) => (item.disabled ? [] : [itemIndex]));
    if (enabled.length === 0) return;
    event.preventDefault();
    if (key === "Home") {
      focusTab(enabled[0]);
    } else if (key === "End") {
      focusTab(enabled[enabled.length - 1]);
    } else {
      const rtl = window.getComputedStyle(event.currentTarget).direction === "rtl";
      const step = (key === "ArrowRight") !== rtl ? 1 : -1;
      const nextPos = (enabled.indexOf(index) + step + enabled.length) % enabled.length;
      focusTab(enabled[nextPos]);
    }
  };

  const tabExtras: { left?: ReactNode; right?: ReactNode } =
    tabBarExtraContent == null
      ? {}
      : isTabBarExtraObject(tabBarExtraContent)
        ? tabBarExtraContent
        : { right: tabBarExtraContent };
  const tabExtraNode = (node: ReactNode) =>
    node === undefined ? null : (
      <div
        className={clsx(styles.tabExtra, classNames?.tabExtra)}
        style={partStyles?.tabExtra}
        data-kx-card-tab-extra=""
      >
        {node}
      </div>
    );
  const tabListStyle =
    tabBarGutter === undefined
      ? partStyles?.tabList
      : { gap: tabBarGutter, ...partStyles?.tabList };

  const tabBar = hasTabs ? (
    <div
      className={clsx(styles.tabs, classNames?.tabs)}
      style={partStyles?.tabs}
      data-kx-card-tabs=""
    >
      {tabExtraNode(tabExtras.left)}
      <div
        role="tablist"
        aria-label={tabsLabel}
        className={clsx(styles.tabList, classNames?.tabList)}
        style={tabListStyle}
        data-kx-card-tablist=""
      >
        {tabItems.map((item, index) => {
          const selected = item.key === activeItem?.key;
          return (
            <button
              key={item.key}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={tabId(index)}
              aria-selected={selected}
              aria-controls={panelId}
              aria-disabled={item.disabled || undefined}
              disabled={item.disabled}
              tabIndex={selected ? 0 : -1}
              className={clsx(
                styles.tab,
                selected && styles.tabActive,
                item.disabled && styles.tabDisabled,
                classNames?.tab,
              )}
              style={partStyles?.tab}
              data-kx-card-tab=""
              data-active={selected ? "" : undefined}
              onClick={() => selectTab(item)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {item.tab ?? item.label}
            </button>
          );
        })}
      </div>
      {tabExtraNode(tabExtras.right)}
    </div>
  ) : null;

  const classes = clsx(
    styles.card,
    variant && styles[`variant-${variant}`],
    styles[`padding-${resolvedPadding}`],
    hoverable && styles.hoverable,
    divided && styles.divided,
    fullWidth && styles.fullWidth,
    bordered === true && styles.bordered,
    bordered === false && styles.unbordered,
    loading && styles.loading,
    hasTabs && styles.hasTabs,
    classNames?.root,
    className,
  );

  let coverNode: ReactNode = null;
  if (cover !== undefined && cover !== null) {
    if (typeof cover === "string") {
      coverNode = <CardCover src={cover} alt="" />;
    } else if (
      isValidElement(cover) &&
      (cover.type as unknown) === (CardCover as unknown)
    ) {
      coverNode = cover;
    } else {
      coverNode = (
        <div
          className={clsx(styles.coverFrame, classNames?.cover)}
          style={partStyles?.cover}
          data-kx-card-cover=""
        >
          {cover}
        </div>
      );
    }
  }

  const childArray = Children.toArray(children);
  const headerNodes = childArray.filter(isCardHeader);
  const restNodes = childArray.filter((child) => !isCardHeader(child));
  const shortcutHeader =
    headerNodes.length === 0 &&
    (title !== undefined || subtitle !== undefined || extra !== undefined) ? (
      <CardHeader title={title} subtitle={subtitle} extra={extra} />
    ) : null;

  const rows = Math.max(1, loadingRows);
  let content: ReactNode;
  if (loading) {
    content = (
      <div
        className={clsx(styles.skeleton, classNames?.skeleton)}
        style={partStyles?.skeleton}
        data-kx-card-skeleton=""
      >
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className={styles.skeletonLine} aria-hidden="true" />
        ))}
        <Box as="span" visuallyHidden>
          Loading
        </Box>
      </div>
    );
  } else if (hasTabs) {
    const activeContent =
      activeItem?.content !== undefined ? <CardBody>{activeItem.content}</CardBody> : restNodes;
    content = (
      <>
        {shortcutHeader}
        {headerNodes}
        {tabBar}
        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeIndex >= 0 ? tabId(activeIndex) : undefined}
          tabIndex={0}
          className={clsx(styles.tabPanel, classNames?.tabPanel)}
          style={partStyles?.tabPanel}
          data-kx-card-tabpanel=""
        >
          {activeContent}
        </div>
      </>
    );
  } else {
    content = (
      <>
        {shortcutHeader}
        {children}
      </>
    );
  }

  const actionsNode =
    !loading && actions && actions.length > 0 ? (
      <CardActions>
        {actions.map((action, index) => (
          <span key={index} className={styles.actionItem}>
            {action}
          </span>
        ))}
      </CardActions>
    ) : null;

  return (
    <CardStyleContext.Provider value={ctx}>
      <Box
        radius={radius}
        shadow={elevation}
        className={classes}
        style={{ ...partStyles?.root, ...style }}
        data-kx-card=""
        data-variant={variant}
        data-size={size}
        data-loading={loading ? "true" : undefined}
        aria-busy={loading || undefined}
        {...(props as BoxProps<"div">)}
      >
        {coverNode}
        {content}
        {actionsNode}
      </Box>
    </CardStyleContext.Provider>
  );
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Content: CardBody,
  Footer: CardFooter,
  Actions: CardActions,
  Meta: CardMeta,
  Cover: CardCover,
  Media: CardCover,
  Grid: CardGrid,
}) as (<T extends ElementType = "div">(props: CardProps<T>) => ReactElement | null) & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Content: typeof CardBody;
  Footer: typeof CardFooter;
  Actions: typeof CardActions;
  Meta: typeof CardMeta;
  Cover: typeof CardCover;
  Media: typeof CardCover;
  Grid: typeof CardGrid;
};
