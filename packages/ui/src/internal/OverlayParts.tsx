import clsx from "clsx";
import {
  createContext,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import { Button } from "../components/Button";
import { IconButton } from "../components/IconButton";
import styles from "./OverlayDialog.module.css";

export const OverlayStackContext = createContext(0);

export function OverlayHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx(styles.header, className)} {...props} />;
}
export function OverlayBody({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx(styles.body, className)} {...props} />;
}
export function OverlayFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx(styles.footer, className)} {...props} />;
}

export function isLegacyCloseButton(icon: ReactNode): icon is ReactElement {
  return (
    isValidElement(icon) &&
    (icon.type === Button || icon.type === IconButton || icon.type === "button")
  );
}

export function DefaultCloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 4 4 20M4 4 20 20" />
    </svg>
  );
}
