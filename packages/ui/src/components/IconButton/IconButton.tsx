import type { ReactNode } from "react";
import { Button, type ButtonProps } from "../Button";
import { useComponentProps } from "../ThemeProvider";
import styles from "./IconButton.module.css";

export interface IconButtonProps extends Omit<
  ButtonProps,
  "children" | "icon" | "iconPosition" | "loadingText" | "fullWidth"
> {
  icon: ReactNode;
  "aria-label": string;
}

export function IconButton(rawProps: IconButtonProps) {
  const { icon, size, className, ...props } = useComponentProps("IconButton", rawProps, {
    size: "md",
  });

  const classes = [styles.iconButton, styles[size], className ?? ""].filter(Boolean).join(" ");

  return <Button {...props} size={size} icon={icon} className={classes} />;
}
