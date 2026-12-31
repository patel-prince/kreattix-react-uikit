import clsx from "clsx";
import { useMemo, type JSX, type ReactNode } from "react";
import { Button, type ButtonLinkProps, type ButtonProps } from "../Button";
import { useComponentProps } from "../ThemeProvider";
import styles from "./IconButton.module.css";

type IconOnlyProps = {
  icon: ReactNode;
  "aria-label": string;
};
type OmittedButtonProps =
  | "children"
  | "icon"
  | "iconPosition"
  | "loadingText"
  | "fullWidth"
  | "aria-label";

export interface IconButtonProps extends Omit<ButtonProps, OmittedButtonProps>, IconOnlyProps {}
export interface IconButtonLinkProps
  extends Omit<ButtonLinkProps, OmittedButtonProps>, IconOnlyProps {}

export function IconButton(rawProps: IconButtonLinkProps): JSX.Element;
export function IconButton(rawProps: IconButtonProps): JSX.Element;
export function IconButton(rawProps: IconButtonProps | IconButtonLinkProps) {
  const { icon, size, className, ...props } = useComponentProps(
    "IconButton",
    rawProps as IconButtonProps,
    {
      size: "md",
    },
  );
  const classes = useMemo<ButtonProps["className"]>(
    () =>
      typeof className === "function"
        ? (state) => clsx(styles.iconButton, className(state))
        : clsx(styles.iconButton, className),
    [className],
  );
  // Button owns the native anchor path (including ref and event semantics).
  if (props.href !== undefined) {
    return (
      <Button
        {...(props as unknown as ButtonLinkProps)}
        size={size}
        icon={icon}
        className={classes}
      />
    );
  }
  return <Button {...props} size={size} icon={icon} className={classes} />;
}
