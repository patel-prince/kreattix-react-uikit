import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import clsx from "clsx";
import { Children, createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from "react";
import type { Breakpoint, Radius, SemanticColor } from "../../types/common";
import { isResponsive, mergePartProps } from "../../utils/style";
import { useComponentProps, useTheme } from "../ThemeProvider";
import styles from "./Avatar.module.css";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarSizeValue = AvatarSize | number;
export type AvatarSizeMap = Partial<Record<Breakpoint, AvatarSizeValue>>;
export type AvatarSizeInput = AvatarSizeValue | AvatarSizeMap;
export type AvatarShape = "circle" | "square";
export type AvatarRadius = Radius;
export type AvatarColor = SemanticColor;
export type AvatarStatus = "online" | "offline" | "busy" | "away" | AvatarColor;
export type AvatarPart = "root" | "image" | "fallback" | "status";
export type AvatarClassNames = Partial<Record<AvatarPart, string>>;
export type AvatarStyles = Partial<Record<AvatarPart, CSSProperties>>;

type AvatarImageStatus = "idle" | "loading" | "loaded" | "error";

const SIZE_TOKENS: Record<AvatarSize, [number, number]> = {
  xs: [24, 10],
  sm: [32, 12],
  md: [40, 14],
  lg: [48, 16],
  xl: [64, 20],
};

const BREAKPOINTS: Breakpoint[] = ["xs", "sm", "md", "lg", "xl"];

function resolveSize(value: AvatarSizeValue): { size: string; fontSize: string } {
  if (typeof value === "number") {
    const px = Math.max(0, value);
    return { size: `${px}px`, fontSize: `${Math.max(9, Math.round(px * 0.36))}px` };
  }
  const [size, fontSize] = SIZE_TOKENS[value] ?? SIZE_TOKENS.md;
  return { size: `${size}px`, fontSize: `${fontSize}px` };
}

function getSizeProps(size: AvatarSizeInput): {
  className?: string;
  style?: Record<string, string>;
} {
  if (isResponsive(size)) {
    const style: Record<string, string> = {};
    for (const bp of BREAKPOINTS) {
      const value = size[bp];
      if (value === undefined) continue;
      const resolved = resolveSize(value);
      style[`--kx-avatar-size-${bp}`] = resolved.size;
      style[`--kx-avatar-fs-${bp}`] = resolved.fontSize;
    }
    return { className: styles.responsive, style };
  }
  if (typeof size === "number") {
    const resolved = resolveSize(size);
    return {
      style: {
        "--kx-avatar-size": resolved.size,
        "--kx-avatar-fs": resolved.fontSize,
      },
    };
  }
  return { className: styles[`size-${size}`] };
}

export interface AvatarOwnProps {
  src?: string;
  srcSet?: string;
  sizes?: string;
  alt?: string;
  name?: string;
  /** Fallback content shown when there is no image or the image fails. */
  fallback?: ReactNode;
  /** Icon shown in the fallback. `fallback` wins over `icon`. */
  icon?: ReactNode;
  /** Custom fallback content. */
  children?: ReactNode;
  size?: AvatarSizeInput;
  shape?: AvatarShape;
  radius?: AvatarRadius;
  color?: AvatarColor;
  status?: AvatarStatus;
  crossOrigin?: "" | "anonymous" | "use-credentials";
  referrerPolicy?: ComponentPropsWithRef<"img">["referrerPolicy"];
  draggable?: boolean;
  loading?: "eager" | "lazy";
  /** Runs when the image fails. Return `false` to keep the image and skip the fallback. */
  onError?: () => boolean | void;
  /** Classes for the avatar parts. */
  classNames?: AvatarClassNames;
  /** Inline styles for the avatar parts. */
  styles?: AvatarStyles;
}

export type AvatarProps = AvatarOwnProps &
  Omit<ComponentPropsWithRef<"span">, keyof AvatarOwnProps | "children">;

interface AvatarGroupContextValue {
  size?: AvatarSizeInput;
  radius?: AvatarRadius;
  shape?: AvatarShape;
}

const AvatarGroupContext = createContext<AvatarGroupContextValue>({});

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function DefaultUserIcon() {
  return (
    <svg
      width="55%"
      height="55%"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function AvatarRoot(rawProps: AvatarProps) {
  const group = useContext(AvatarGroupContext);
  const { components } = useTheme();
  const avatarTheme = components?.Avatar;

  const {
    src,
    srcSet,
    sizes,
    alt,
    name,
    fallback,
    icon,
    children,
    size,
    shape,
    color,
    status,
    crossOrigin,
    referrerPolicy,
    draggable,
    loading,
    onError,
    classNames,
    styles: partStyles,
    className,
    style,
    ...props
  } = useComponentProps("Avatar", rawProps, {
    size: group.size ?? "md",
    radius: group.radius ?? (group.shape === "square" ? "md" : "full"),
    shape: group.shape ?? "circle",
    color: "primary",
  });

  const effectiveRadius: AvatarRadius =
    rawProps.radius ??
    group.radius ??
    avatarTheme?.defaultProps?.radius ??
    (shape === "square" ? "md" : "full");

  const [imageStatus, setImageStatus] = useState<AvatarImageStatus>("idle");
  const [keepBrokenImage, setKeepBrokenImage] = useState(false);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    setKeepBrokenImage(false);
  }, [src, srcSet]);

  const handleLoadingStatusChange = (nextStatus: AvatarImageStatus) => {
    setImageStatus(nextStatus);
    if (nextStatus === "error") {
      const result = onErrorRef.current?.();
      if (result === false) setKeepBrokenImage(true);
    }
  };

  const { className: sizeClassName, style: sizeStyle } = getSizeProps(size);

  const rootBaseClass = clsx(
    styles.avatar,
    sizeClassName,
    styles[`radius-${effectiveRadius}`],
    styles[`color-${color}`],
  );

  let renderedFallback: ReactNode;
  if (fallback !== undefined) {
    renderedFallback = fallback;
  } else if (icon !== undefined) {
    renderedFallback = icon;
  } else if (children !== undefined && children !== null && children !== false) {
    renderedFallback = children;
  } else if (name) {
    renderedFallback = <span>{getInitials(name)}</span>;
  } else {
    renderedFallback = avatarTheme?.fallbackIcon ?? <DefaultUserIcon />;
  }

  const imageVisible = Boolean(src) && imageStatus === "loaded";
  const brokenPrevented = Boolean(src) && keepBrokenImage && imageStatus === "error";

  const imagePart = mergePartProps("image", styles.img, classNames, partStyles);

  return (
    <BaseAvatar.Root
      {...mergePartProps("root", rootBaseClass, classNames, partStyles, {
        extraClass: className,
        extraStyle: { ...(sizeStyle as CSSProperties | undefined), ...style },
      })}
      {...props}
      data-kx-avatar=""
      role={props.role ?? (imageVisible ? undefined : "img")}
      aria-label={props["aria-label"] ?? (imageVisible ? undefined : alt ?? name ?? "Avatar")}
    >
      {src ? (
        brokenPrevented ? (
          <img
            {...imagePart}
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt=""
            aria-hidden="true"
            crossOrigin={crossOrigin}
            referrerPolicy={referrerPolicy}
            draggable={draggable}
            loading={loading}
            data-kx-avatar-image=""
          />
        ) : (
          <BaseAvatar.Image
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={alt ?? name ?? ""}
            crossOrigin={crossOrigin}
            referrerPolicy={referrerPolicy}
            draggable={draggable}
            loading={loading}
            {...imagePart}
            data-kx-avatar-image=""
            onLoadingStatusChange={handleLoadingStatusChange}
          />
        )
      ) : null}
      {brokenPrevented ? null : (
        <BaseAvatar.Fallback {...mergePartProps("fallback", styles.fallback, classNames, partStyles)}>
          {renderedFallback}
        </BaseAvatar.Fallback>
      )}
      {status ? (
        <span
          {...mergePartProps(
            "status",
            clsx(styles.status, styles[`status-${status}`]),
            classNames,
            partStyles,
          )}
          data-kx-avatar-status=""
          aria-hidden="true"
        />
      ) : null}
    </BaseAvatar.Root>
  );
}

export type AvatarGroupPart = "root" | "excess";
export type AvatarGroupClassNames = Partial<Record<AvatarGroupPart, string>>;
export type AvatarGroupStyles = Partial<Record<AvatarGroupPart, CSSProperties>>;

export interface AvatarGroupMax {
  count?: number;
  style?: CSSProperties;
  className?: string;
  /** Custom content for the overflow avatar. It gets the hidden count. */
  render?: (excess: number) => ReactNode;
}

export interface AvatarGroupOwnProps {
  /** Maximum visible avatars. Use an object to style or replace the overflow avatar. */
  max?: number | AvatarGroupMax;
  size?: AvatarSizeInput;
  radius?: AvatarRadius;
  shape?: AvatarShape;
  /** Overlap between avatars in pixels, or a CSS length. Default is 8. */
  spacing?: number | string;
  dir?: "ltr" | "rtl";
  classNames?: AvatarGroupClassNames;
  styles?: AvatarGroupStyles;
  children?: ReactNode;
}

export type AvatarGroupProps = AvatarGroupOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof AvatarGroupOwnProps | "children">;

function resolveSpacing(spacing?: number | string): string | undefined {
  if (spacing === undefined) return undefined;
  if (typeof spacing === "number") return `${-Math.abs(spacing)}px`;
  return spacing;
}

function AvatarGroup({
  max,
  size = "md",
  radius,
  shape,
  spacing,
  dir,
  classNames,
  styles: partStyles,
  className,
  style,
  children,
  ...props
}: AvatarGroupProps) {
  const maxConfig: AvatarGroupMax =
    typeof max === "number" ? { count: max } : (max ?? {});
  const items = Children.toArray(children);
  const count = maxConfig.count;
  const hasLimit = count !== undefined && items.length > count;
  const visible = hasLimit ? items.slice(0, count) : items;
  const excess = hasLimit ? items.length - count : 0;

  const { components } = useTheme();
  const excessSize = getSizeProps(size);
  const excessRadius: AvatarRadius =
    radius ??
    components?.Avatar?.defaultProps?.radius ??
    (shape === "square" ? "md" : "full");
  const overlap = resolveSpacing(spacing);
  const groupContextValue = useMemo(() => ({ size, radius, shape }), [size, radius, shape]);

  return (
    <div
      {...mergePartProps("root", styles.group, classNames, partStyles, {
        extraClass: className,
        extraStyle: {
          ...(overlap ? { "--kx-avatar-group-spacing": overlap } : null),
          ...style,
        } as CSSProperties,
      })}
      dir={dir}
      data-kx-avatar-group=""
      {...props}
    >
      <AvatarGroupContext.Provider value={groupContextValue}>
        {visible}
      </AvatarGroupContext.Provider>
      {excess > 0 ? (
        maxConfig.render ? (
          maxConfig.render(excess)
        ) : (
          <span
            {...mergePartProps(
              "excess",
              clsx(styles.avatar, excessSize.className, styles[`radius-${excessRadius}`], styles.excess),
              classNames,
              partStyles,
              {
                extraClass: maxConfig.className,
                extraStyle: {
                  ...(excessSize.style as CSSProperties | undefined),
                  ...maxConfig.style,
                } as CSSProperties,
              },
            )}
            data-kx-avatar-excess=""
          >
            +{excess}
          </span>
        )
      ) : null}
    </div>
  );
}

export const Avatar = Object.assign(AvatarRoot, { Group: AvatarGroup });
