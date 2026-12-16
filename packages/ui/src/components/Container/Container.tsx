import type { ElementType } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Container.module.css";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "fluid" | "full";

export interface ContainerOwnProps {
  size?: ContainerSize;
}

export type ContainerProps<T extends ElementType = "div"> = ContainerOwnProps &
  Omit<BoxProps<T>, keyof ContainerOwnProps>;

function ContainerRoot<T extends ElementType = "div">(rawProps: ContainerProps<T>) {
  const { size, className, ...props } = useComponentProps(
    "Container",
    rawProps as ContainerProps<"div">,
    {},
  );

  const classes = [styles.container, size ? styles[`size-${size}`] : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <Box className={classes} {...(props as BoxProps<"div">)} />;
}

export const Container = ContainerRoot as <T extends ElementType = "div">(
  props: ContainerProps<T>,
) => React.ReactElement | null;
