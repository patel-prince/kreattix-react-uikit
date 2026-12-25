import type { ElementType, ReactElement } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import { resolveRowStyles } from "./Row.styles";
import type { RowProps } from "./Row.types";

function RowRoot<T extends ElementType = "div">(rawProps: RowProps<T>) {
  const { columns, gutter, align, justify, className, style, ...props } = useComponentProps(
    "Row",
    rawProps as RowProps<"div">,
    {},
  );
  const resolved = resolveRowStyles({ columns, gutter, align, justify }, className, style);
  return <Box {...(props as BoxProps<"div">)} display="flex" {...resolved} />;
}

export const Row = RowRoot as <T extends ElementType = "div">(
  props: RowProps<T>,
) => ReactElement | null;
