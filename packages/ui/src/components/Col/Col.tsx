import type { ElementType, ReactElement } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import { resolveColStyles } from "../Row/Row.styles";
import type { ColProps } from "./Col.types";

function ColRoot<T extends ElementType = "div">(rawProps: ColProps<T>) {
  const { span, offset, order, className, style, ...props } = useComponentProps(
    "Col",
    rawProps as ColProps<"div">,
    {},
  );
  const resolved = resolveColStyles({ span, offset, order }, className, style);
  return <Box {...(props as BoxProps<"div">)} {...resolved} />;
}
export const Col = ColRoot as <T extends ElementType = "div">(
  props: ColProps<T>,
) => ReactElement | null;
