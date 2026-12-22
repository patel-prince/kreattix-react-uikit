import clsx from "clsx";
import type { ComponentPropsWithRef, MouseEvent, ReactNode } from "react";
import type { Radius } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Alert.module.css";

export type AlertVariant = "soft" | "solid" | "outline" | "subtle";
export type AlertColor = "info" | "success" | "warning" | "danger" | "neutral";
export type AlertRadius = Radius;

export interface AlertOwnProps {
  variant?: AlertVariant;
  color?: AlertColor;
  radius?: AlertRadius;
  title?: ReactNode;
  icon?: ReactNode | false;
  closable?: boolean;
  closeLabel?: string;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  action?: ReactNode;
}

export type AlertProps = AlertOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof AlertOwnProps | "title">;

function DefaultIcon({ color }: { color: AlertColor }) {
  if (color === "success") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (color === "warning") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    );
  }
  if (color === "danger") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function Alert(rawProps: AlertProps) {
  const {
    variant,
    color,
    radius,
    title,
    icon,
    closable,
    closeLabel,
    onClose,
    action,
    className,
    children,
    ...props
  } = useComponentProps("Alert", rawProps, {
    variant: "subtle",
    color: "info",
    radius: "md",
    closable: false,
    closeLabel: "Close alert",
  });

  const classes = clsx(
    styles.alert,
    styles[`variant-${variant}`],
    styles[`color-${color}`],
    styles[`radius-${radius}`],
    className,
  );

  const renderedIcon =
    icon === false ? null : (
      <span className={styles.icon} aria-hidden="true">
        {icon ?? <DefaultIcon color={color} />}
      </span>
    );

  return (
    <div className={classes} {...props} data-kx-alert="" role={props.role ?? "alert"}>
      {renderedIcon}
      <div className={styles.content}>
        {title ? <div className={styles.title}>{title}</div> : null}
        {children ? <div className={styles.description}>{children}</div> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
      {closable ? (
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label={closeLabel}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
