import clsx from "clsx";
import { createContext, isValidElement, useContext, useMemo } from "react";
import type { CSSProperties, ElementType, ReactElement, ReactNode } from "react";
import { Box, type BoxProps, type BoxRadius, type BoxShadow } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Card.module.css";

export type CardVariant = "outlined" | "filled" | "ghost";
export type CardElevation = BoxShadow;
export type CardPadding = "none" | "sm" | "md" | "lg";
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
  | "skeleton";

export type CardClassNames = Partial<Record<CardPart, string>>;
export type CardStyles = Partial<Record<CardPart, CSSProperties>>;

export interface CardOwnProps {
  variant?: CardVariant;
  elevation?: CardElevation;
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
}

export type CardGridProps<T extends ElementType = "div"> = CardGridOwnProps &
  Omit<BoxProps<T>, keyof CardGridOwnProps>;

function CardGrid<T extends ElementType = "div">(rawProps: CardGridProps<T>) {
  const { span = 4, className, style, ...props } = rawProps as CardGridProps<"div">;
  const { classNames, styles: partStyles } = useCardStyles();
  const clamped = Math.min(12, Math.max(1, span));
  return (
    <Box
      className={clsx(styles.gridItem, classNames?.grid, className)}
      style={{ width: `${(clamped / 12) * 100}%`, ...partStyles?.grid, ...style }}
      data-kx-card-grid=""
      {...(props as BoxProps<"div">)}
    />
  );
}

function CardRoot<T extends ElementType = "div">(rawProps: CardProps<T>) {
  const {
    variant,
    elevation,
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
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Card", rawProps as CardProps<"div">, {
    variant: "outlined",
    elevation: "none",
    padding: "md",
    radius: "lg",
    hoverable: false,
    divided: true,
    fullWidth: false,
    loading: false,
    loadingRows: 3,
  });

  const ctx = useMemo(
    () => ({ classNames, styles: partStyles }),
    [classNames, partStyles],
  );

  const classes = clsx(
    styles.card,
    variant && styles[`variant-${variant}`],
    padding && styles[`padding-${padding}`],
    hoverable && styles.hoverable,
    divided && styles.divided,
    fullWidth && styles.fullWidth,
    bordered === true && styles.bordered,
    bordered === false && styles.unbordered,
    loading && styles.loading,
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

  const rows = Math.max(1, loadingRows);
  const content = loading ? (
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
  ) : (
    children
  );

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
