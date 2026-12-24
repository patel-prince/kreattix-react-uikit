import clsx from "clsx";
import { isValidElement, useEffect, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { mergePartProps } from "../../utils/style";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Badge.module.css";

export type BadgeVariant = "solid" | "soft" | "outline" | "subtle" | "dot";
export type BadgeColor = SemanticColor;
export type BadgeSize = Size;
export type BadgeRadius = Radius;
export type BadgeStatus = "success" | "processing" | "default" | "error" | "warning";
export type BadgePart = "root" | "anchor" | "indicator" | "dot" | "status";
export type BadgeClassNames = Partial<Record<BadgePart, string>>;
export type BadgeStyles = Partial<Record<BadgePart, CSSProperties>>;

export interface BadgeAnchorOrigin {
  vertical?: "top" | "bottom";
  horizontal?: "left" | "right";
}

export interface BadgeOwnProps {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: BadgeSize;
  radius?: BadgeRadius;
  dot?: boolean;
  /** Animate the status dot with a ripple/pulse effect. */
  pulse?: boolean;
  /** Number or content for the indicator. Numbers over `max` show as `max+`. */
  count?: ReactNode;
  /** Largest number shown before it becomes `max+`. */
  max?: number;
  /** Show a `0` count. Zero is hidden by default. */
  showZero?: boolean;
  /** Hide the indicator and show only the content. */
  invisible?: boolean;
  /** Standalone status dot, with optional text in `children`. */
  status?: BadgeStatus;
  /** Corner of the wrapped child for the indicator. Default is top right. */
  anchorOrigin?: BadgeAnchorOrigin;
  /** Move the indicator by pixels: `[x, y]`. Positive values move right and down. */
  offset?: [number, number];
  /** Classes for the badge parts. */
  classNames?: BadgeClassNames;
  /** Inline styles for the badge parts. */
  styles?: BadgeStyles;
  children?: ReactNode;
}

export type BadgeProps = BadgeOwnProps &
  Omit<ComponentPropsWithRef<"span">, keyof BadgeOwnProps>;

const STATUS_COLOR: Record<BadgeStatus, BadgeColor> = {
  success: "success",
  processing: "primary",
  default: "neutral",
  error: "danger",
  warning: "warning",
};

function formatCount(count: ReactNode, max: number, showZero: boolean): ReactNode {
  if (count === undefined || count === null || count === false) return null;
  if (typeof count === "number") {
    if (Number.isNaN(count)) return null;
    if (count === 0 && !showZero) return null;
    return count > max ? `${max}+` : count;
  }
  if (typeof count === "string" && count === "") return null;
  return count;
}

function ScrollDigit({ value, count }: { value: number; count: number }) {
  const [prevValue, setPrevValue] = useState(value);
  const [prevCount, setPrevCount] = useState(count);
  const unchanged = prevValue === value;

  useEffect(() => {
    if (unchanged) return;
    const timer = setTimeout(() => {
      setPrevValue(value);
      setPrevCount(count);
    }, 1000);
    return () => clearTimeout(timer);
  }, [value, count, unchanged]);

  const settle = () => {
    setPrevValue(value);
    setPrevCount(count);
  };

  if (unchanged) {
    return (
      <span className={styles.scrollClip} data-kx-badge-digit="">
        <span
          className={styles.scrollColumn}
          style={{ transition: "none" }}
          data-kx-badge-scroll=""
        >
          <span className={styles.scrollUnit}>{value}</span>
        </span>
      </span>
    );
  }

  const direction = prevCount < count ? 1 : -1;
  const steps = direction === 1 ? (value - prevValue + 10) % 10 : (prevValue - value + 10) % 10;
  const digits: number[] = [];
  for (let index = 0; index <= steps; index += 1) {
    digits.push((prevValue + direction * index + 10) % 10);
  }

  return (
    <span className={styles.scrollClip} data-kx-badge-digit="">
      <span
        className={styles.scrollColumn}
        style={{ transform: `translateY(${-direction * steps}em)` }}
        onTransitionEnd={settle}
        data-kx-badge-scroll=""
      >
        {digits.map((digit, index) => (
          <span
            className={styles.scrollUnit}
            key={index}
            aria-hidden={index < digits.length - 1 || undefined}
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

function CountContent({ value }: { value: ReactNode }) {
  if (typeof value === "number" && Number.isInteger(value) && value >= 0) {
    const digits = String(value).split("");
    return (
      <>
        {digits.map((digit, index) => (
          <ScrollDigit key={digits.length - index} value={Number(digit)} count={value} />
        ))}
      </>
    );
  }
  return <>{value}</>;
}

function BadgeRoot(rawProps: BadgeProps) {
  const {
    variant,
    color,
    size,
    radius,
    dot,
    pulse,
    count,
    max,
    showZero,
    invisible,
    status,
    anchorOrigin,
    offset,
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Badge", rawProps, {
    variant: "soft",
    color: "primary",
    size: "md",
    radius: "full",
    dot: false,
    pulse: false,
    max: 99,
    showZero: false,
    invisible: false,
  });

  const effectiveColor: BadgeColor = status ? STATUS_COLOR[status] : color;
  const formattedCount = formatCount(count, max, showZero);
  const hasAnchor = children !== undefined && children !== null && children !== false;
  const childIsElement = hasAnchor && isValidElement(children);

  if (status !== undefined) {
    return (
      <span
        {...mergePartProps(
          "root",
          clsx(
            styles.badge,
            styles[`variant-${variant}`],
            styles[`color-${effectiveColor}`],
            styles[`size-${size}`],
            styles[`radius-${radius}`],
          ),
          classNames,
          partStyles,
          {
            extraClass: className,
            extraStyle: style,
          },
        )}
        {...props}
        data-kx-badge=""
        data-kx-badge-status-root=""
      >
        {invisible ? null : (
          <span
            {...mergePartProps(
              "status",
              clsx(
                styles.statusDot,
                styles[`status-dot-${size}`],
                styles[`color-${effectiveColor}`],
                pulse && styles.statusProcessing,
              ),
              classNames,
              partStyles,
            )}
            aria-hidden="true"
            data-kx-badge-status=""
          />
        )}
        {hasAnchor ? (
          <span {...mergePartProps("indicator", styles.statusText, classNames, partStyles)}>
            {children}
          </span>
        ) : null}
      </span>
    );
  }

  const isCountOverlay = hasAnchor && count !== undefined;
  const isDotOverlay = hasAnchor && dot && childIsElement;

  if (isCountOverlay || isDotOverlay) {
    const vertical = anchorOrigin?.vertical ?? "top";
    const horizontal = anchorOrigin?.horizontal ?? "right";
    const indicatorVisible = !invisible && (dot || formattedCount !== null);
    const indicatorStyle = {
      ...(offset
        ? {
            "--kx-badge-offset-x": `${offset[0]}px`,
            "--kx-badge-offset-y": `${offset[1]}px`,
          }
        : null),
      ...partStyles?.indicator,
    } as CSSProperties;

    return (
      <span
        {...mergePartProps("root", styles.root, classNames, partStyles, {
          extraClass: className,
          extraStyle: style,
        })}
        {...props}
        data-kx-badge=""
        data-kx-badge-overlay=""
      >
        <span
          {...mergePartProps("anchor", styles.anchor, classNames, partStyles)}
          data-kx-badge-anchor=""
        >
          {children}
        </span>
        {indicatorVisible ? (
          <span
            {...mergePartProps(
              "indicator",
              clsx(
                styles.indicator,
                styles[`pos-${vertical}-${horizontal}`],
                dot
                  ? clsx(styles.dot, styles.dotIndicator, styles[`color-${effectiveColor}`], styles[`dot-size-${size}`])
                  : clsx(
                      styles[`indicator-size-${size}`],
                      styles[`variant-${variant}`],
                      styles[`color-${effectiveColor}`],
                      styles[`radius-${radius}`],
                    ),
              ),
              classNames,
              partStyles,
              { extraStyle: indicatorStyle },
            )}
            data-kx-badge-indicator=""
          >
            {dot ? null : <CountContent value={formattedCount} />}
          </span>
        ) : null}
      </span>
    );
  }

  if (count !== undefined) {
    if (invisible) return null;
    if (dot) {
      return (
        <span
          className={clsx(
            styles.badge,
            styles[`color-${effectiveColor}`],
            styles[`size-${size}`],
            styles[`radius-${radius}`],
            classNames?.root,
            className,
          )}
          style={{ ...partStyles?.root, ...style }}
          {...props}
          data-kx-badge=""
        >
          <span
            className={clsx(styles.dot, styles.dotInline, classNames?.dot)}
            style={partStyles?.dot}
            aria-hidden="true"
            data-kx-badge-dot=""
          />
        </span>
      );
    }
    if (formattedCount === null) return null;
    return (
      <span
        className={clsx(
          styles.badge,
          styles[`variant-${variant}`],
          styles[`color-${effectiveColor}`],
          styles[`size-${size}`],
          styles[`radius-${radius}`],
          classNames?.root,
          className,
        )}
        style={{ ...partStyles?.root, ...style }}
        {...props}
        data-kx-badge=""
      >
        <span className={classNames?.indicator} style={partStyles?.indicator}>
          <CountContent value={formattedCount} />
        </span>
      </span>
    );
  }

  return (
    <span
      className={clsx(
        styles.badge,
        styles[`variant-${variant}`],
        styles[`color-${effectiveColor}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        classNames?.root,
        className,
      )}
      style={{ ...partStyles?.root, ...style }}
      {...props}
      data-kx-badge=""
    >
      {dot && !invisible ? (
        <span
          className={clsx(styles.dot, styles.dotInline, classNames?.dot)}
          style={partStyles?.dot}
          aria-hidden="true"
          data-kx-badge-dot=""
        />
      ) : null}
      {children}
    </span>
  );
}

export type BadgeRibbonPlacement = "start" | "end";
export type BadgeRibbonPart = "root" | "ribbon";
export type BadgeRibbonClassNames = Partial<Record<BadgeRibbonPart, string>>;
export type BadgeRibbonStyles = Partial<Record<BadgeRibbonPart, CSSProperties>>;

export interface BadgeRibbonOwnProps {
  text?: ReactNode;
  color?: BadgeColor;
  placement?: BadgeRibbonPlacement;
  size?: BadgeSize;
  classNames?: BadgeRibbonClassNames;
  styles?: BadgeRibbonStyles;
  children?: ReactNode;
}

export type BadgeRibbonProps = BadgeRibbonOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof BadgeRibbonOwnProps>;

function BadgeRibbon(rawProps: BadgeRibbonProps) {
  const {
    text,
    color,
    placement,
    size,
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ...props
  } = useComponentProps("Badge", rawProps, {
    color: "danger",
    placement: "end",
    size: "md",
  });

  return (
    <div
      {...mergePartProps("root", styles.ribbonRoot, classNames, partStyles, {
        extraClass: className,
        extraStyle: style,
      })}
      {...props}
      data-kx-badge-ribbon-root=""
    >
      {children}
      <span
        {...mergePartProps(
          "ribbon",
          clsx(
            styles.ribbon,
            styles[`ribbon-${placement}`],
            styles[`ribbon-size-${size}`],
            styles["variant-solid"],
            styles[`color-${color}`],
          ),
          classNames,
          partStyles,
        )}
        data-kx-badge-ribbon=""
      >
        {text}
      </span>
    </div>
  );
}

export const Badge = Object.assign(BadgeRoot, { Ribbon: BadgeRibbon });
