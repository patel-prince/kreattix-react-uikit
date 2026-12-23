import { useMemo, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";
import type {
  ButtonColor,
  ButtonRadius,
  ButtonShape,
  ButtonSize,
  ButtonTextColor,
  ButtonVariant,
} from "../Button";
import { ComponentDefaultsProvider, useComponentProps } from "../ThemeProvider";
import styles from "./ButtonGroup.module.css";

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type ButtonGroupGap = "none" | "xs" | "sm" | "md" | "lg";
export type ButtonGroupPart = "root";

export interface ButtonGroupOwnProps {
  /** Stack the buttons in a row or a column. */
  orientation?: ButtonGroupOrientation;
  /** Join the buttons with shared borders. Set to false to add a gap. */
  attached?: boolean;
  /** Space between buttons when attached is false. */
  gap?: ButtonGroupGap;
  /** Stretch the group to the full width of its container. */
  fullWidth?: boolean;
  /** Shortcut for fullWidth. */
  block?: boolean;
  /** Default variant for child Button and IconButton elements. */
  variant?: ButtonVariant;
  /** Default color for child Button and IconButton elements. */
  color?: ButtonColor;
  /** Default size for child Button and IconButton elements. */
  size?: ButtonSize;
  /** Default text color for child solid Button elements. */
  textColor?: ButtonTextColor;
  /** Default radius for child Button and IconButton elements. */
  radius?: ButtonRadius;
  /** Default shape for child Button and IconButton elements. */
  shape?: ButtonShape;
  /** Disable every child Button and IconButton element. */
  disabled?: boolean;
  classNames?: Partial<Record<ButtonGroupPart, string>>;
  styles?: Partial<Record<ButtonGroupPart, CSSProperties>>;
}

export type ButtonGroupProps = ButtonGroupOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof ButtonGroupOwnProps | "color"> & {
    children: ReactNode;
  };

function ButtonGroupRoot(rawProps: ButtonGroupProps) {
  const {
    orientation,
    attached,
    gap,
    fullWidth,
    block,
    variant,
    color,
    size,
    textColor,
    radius,
    shape,
    disabled,
    classNames,
    styles: partStyles,
    className,
    style,
    children,
    ref,
    ...props
  } = useComponentProps("ButtonGroup", rawProps, {
    orientation: "horizontal",
    attached: true,
    gap: "sm",
    fullWidth: false,
  });

  const isFullWidth = Boolean(fullWidth || block);

  const classes = clsx(
    styles.group,
    styles[orientation],
    attached ? styles.attached : [styles.detached, styles[`gap-${gap}`]],
    isFullWidth && styles.fullWidth,
    classNames?.root,
    className,
  );

  const hasGroupDefaults =
    variant !== undefined ||
    color !== undefined ||
    size !== undefined ||
    textColor !== undefined ||
    radius !== undefined ||
    shape !== undefined ||
    disabled !== undefined;

  const groupComponents = useMemo(() => {
    if (!hasGroupDefaults) return undefined;
    const shared = {
      ...(variant !== undefined ? { variant } : {}),
      ...(color !== undefined ? { color } : {}),
      ...(size !== undefined ? { size } : {}),
      ...(textColor !== undefined ? { textColor } : {}),
      ...(radius !== undefined ? { radius } : {}),
      ...(shape !== undefined ? { shape } : {}),
      ...(disabled !== undefined ? { disabled } : {}),
    };
    return {
      Button: { defaultProps: shared },
      IconButton: { defaultProps: shared },
    };
  }, [hasGroupDefaults, variant, color, size, textColor, radius, shape, disabled]);

  const content = (
    <div
      {...props}
      ref={ref}
      role="group"
      data-kx-buttongroup=""
      data-orientation={orientation}
      data-attached={attached ? "" : undefined}
      className={classes}
      style={{ ...partStyles?.root, ...style }}
    >
      {children}
    </div>
  );

  return groupComponents ? (
    <ComponentDefaultsProvider components={groupComponents}>{content}</ComponentDefaultsProvider>
  ) : (
    content
  );
}

export interface ButtonGroupSplitOwnProps extends Omit<ButtonGroupOwnProps, "attached" | "gap"> {
  /** Trailing control, for example an IconButton that opens a menu. */
  trigger: ReactNode;
  /** Main action buttons. */
  children: ReactNode;
}

export type ButtonGroupSplitProps = ButtonGroupSplitOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof ButtonGroupSplitOwnProps | "color" | "children">;

function ButtonGroupSplit(rawProps: ButtonGroupSplitProps) {
  const { trigger, children, className, ...props } = rawProps;
  return (
    <ButtonGroup
      {...props}
      attached={false}
      gap="none"
      className={clsx(styles.split, className)}
    >
      {children}
      {trigger}
    </ButtonGroup>
  );
}

export const ButtonGroup = Object.assign(ButtonGroupRoot, { Split: ButtonGroupSplit });
