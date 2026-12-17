import clsx from "clsx";
import type { ElementType } from "react";
import { Box, type BoxProps, type BoxRadius, type BoxShadow } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Card.module.css";

export type CardVariant = "outlined" | "filled" | "ghost";
export type CardElevation = BoxShadow;
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardOwnProps {
  variant?: CardVariant;
  elevation?: CardElevation;
  padding?: CardPadding;
  radius?: BoxRadius;
  hoverable?: boolean;
  divided?: boolean;
  fullWidth?: boolean;
  bordered?: boolean;
}

export type CardProps<T extends ElementType = "div"> = CardOwnProps &
  Omit<BoxProps<T>, keyof CardOwnProps>;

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
    className,
    ...props
  } = useComponentProps("Card", rawProps as CardProps<"div">, {
    variant: "outlined",
    elevation: "none",
    padding: "md",
    radius: "lg",
    hoverable: false,
    divided: true,
    fullWidth: false,
  });

  const classes = clsx(
    styles.card,
    variant && styles[`variant-${variant}`],
    padding && styles[`padding-${padding}`],
    hoverable && styles.hoverable,
    divided && styles.divided,
    fullWidth && styles.fullWidth,
    bordered === true && styles.bordered,
    bordered === false && styles.unbordered,
    className,
  );

  return (
    <Box radius={radius} shadow={elevation} className={classes} {...(props as BoxProps<"div">)} />
  );
}

function CardHeader<T extends ElementType = "div">({ className, ...props }: BoxProps<T>) {
  return <Box className={clsx(styles.header, className)} {...(props as BoxProps<"div">)} />;
}

function CardBody<T extends ElementType = "div">({ className, ...props }: BoxProps<T>) {
  return <Box className={clsx(styles.body, className)} {...(props as BoxProps<"div">)} />;
}

function CardFooter<T extends ElementType = "div">({ className, ...props }: BoxProps<T>) {
  return <Box className={clsx(styles.footer, className)} {...(props as BoxProps<"div">)} />;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
}) as (<T extends ElementType = "div">(props: CardProps<T>) => React.ReactElement | null) & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
};
