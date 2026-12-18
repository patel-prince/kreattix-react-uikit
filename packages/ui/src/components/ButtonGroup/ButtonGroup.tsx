import { useMemo, type ComponentProps, type ReactNode } from "react";
import clsx from "clsx";
import type { ButtonColor, ButtonRadius, ButtonSize, ButtonVariant } from "../Button";
import { ThemeProvider, useComponentProps, useTheme } from "../ThemeProvider";
import styles from "./ButtonGroup.module.css";

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type ButtonGroupGap = "none" | "xs" | "sm" | "md" | "lg";

export interface ButtonGroupProps extends Omit<ComponentProps<"div">, "color"> {
  orientation?: ButtonGroupOrientation;
  attached?: boolean;
  gap?: ButtonGroupGap;
  fullWidth?: boolean;
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  radius?: ButtonRadius;
  children: ReactNode;
}

export function ButtonGroup(rawProps: ButtonGroupProps) {
  const {
    orientation,
    attached,
    gap,
    fullWidth,
    variant,
    color,
    size,
    radius,
    className,
    children,
    ...props
  } = useComponentProps("ButtonGroup", rawProps, {
    orientation: "horizontal",
    attached: true,
    gap: "sm",
    fullWidth: false,
  });

  const { theme, components } = useTheme();

  const classes = clsx(
    styles.group,
    styles[orientation],
    attached ? styles.attached : [styles.detached, styles[`gap-${gap}`]],
    fullWidth && styles.fullWidth,
    className,
  );

  const hasGroupDefaults =
    variant !== undefined || color !== undefined || size !== undefined || radius !== undefined;

  const content = (
    <div {...props} role="group" className={classes}>
      {children}
    </div>
  );

  if (!hasGroupDefaults) {
    return content;
  }

  const mergedComponents = useMemo(
    () => ({
      ...components,
      Button: {
        ...components?.Button,
        defaultProps: {
          ...components?.Button?.defaultProps,
          ...(variant !== undefined ? { variant } : {}),
          ...(color !== undefined ? { color } : {}),
          ...(size !== undefined ? { size } : {}),
          ...(radius !== undefined ? { radius } : {}),
        },
      },
      IconButton: {
        ...components?.IconButton,
        defaultProps: {
          ...components?.IconButton?.defaultProps,
          ...(variant !== undefined ? { variant } : {}),
          ...(color !== undefined ? { color } : {}),
          ...(size !== undefined ? { size } : {}),
          ...(radius !== undefined ? { radius } : {}),
        },
      },
    }),
    [components, variant, color, size, radius],
  );

  return (
    <ThemeProvider theme={theme} components={mergedComponents}>
      {content}
    </ThemeProvider>
  );
}
