import clsx from "clsx";
import { Children, useState, type ComponentProps, type ReactNode } from "react";
import type { Radius, SemanticColor } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Avatar.module.css";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarRadius = Radius;
export type AvatarColor = SemanticColor;
export type AvatarStatus = "online" | "offline" | "busy" | "away" | AvatarColor;

export interface AvatarOwnProps {
  src?: string;
  alt?: string;
  name?: string;
  fallback?: ReactNode;
  size?: AvatarSize;
  radius?: AvatarRadius;
  color?: AvatarColor;
  status?: AvatarStatus;
}

export type AvatarProps = AvatarOwnProps & Omit<ComponentProps<"span">, keyof AvatarOwnProps>;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function AvatarRoot(rawProps: AvatarProps) {
  const { src, alt, name, fallback, size, radius, color, status, className, ...props } =
    useComponentProps("Avatar", rawProps, {
      size: "md",
      radius: "full",
      color: "primary",
    });

  const [imgError, setImgError] = useState(false);
  const showImg = Boolean(src) && !imgError;

  const classes = clsx(
    styles.avatar,
    styles[`size-${size}`],
    styles[`radius-${radius}`],
    styles[`color-${color}`],
    className,
  );

  const renderedFallback = fallback ?? (
    name ? (
      <span>{getInitials(name)}</span>
    ) : (
      <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    )
  );

  return (
    <span
      className={classes}
      {...props}
      role={props.role ?? (showImg ? undefined : "img")}
      aria-label={props["aria-label"] ?? (showImg ? undefined : alt ?? name ?? "Avatar")}
    >
      {showImg ? (
        <img
          src={src}
          alt={alt ?? name ?? ""}
          className={styles.img}
          onError={() => setImgError(true)}
        />
      ) : (
        renderedFallback
      )}
      {status ? <span className={clsx(styles.status, styles[`status-${status}`])} aria-hidden="true" /> : null}
    </span>
  );
}

export interface AvatarGroupProps extends ComponentProps<"div"> {
  max?: number;
  size?: AvatarSize;
  radius?: AvatarRadius;
}

function AvatarGroup({ max, size = "md", radius = "full", className, children, ...props }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const visible = max !== undefined && items.length > max ? items.slice(0, max) : items;
  const excess = max !== undefined && items.length > max ? items.length - max : 0;

  return (
    <div className={clsx(styles.group, className)} {...props}>
      {visible}
      {excess > 0 ? (
        <span className={clsx(styles.avatar, styles[`size-${size}`], styles[`radius-${radius}`], styles.excess)}>
          +{excess}
        </span>
      ) : null}
    </div>
  );
}

export const Avatar = Object.assign(AvatarRoot, { Group: AvatarGroup });
