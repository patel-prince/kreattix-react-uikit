import type { ElementType, ReactElement } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import { resolveFlexStyles, resolveFlexItemStyles } from "./Flex.styles";
import type { FlexProps, FlexItemProps } from "./Flex.types";

export type * from "./Flex.types";

function FlexRoot<T extends ElementType = "div">(rawProps: FlexProps<T>) {
  const {
    direction,
    align,
    justify,
    alignContent,
    wrap,
    gap,
    rowGap,
    columnGap,
    inline,
    className,
    style,
    ...props
  } = useComponentProps("Flex", rawProps as FlexProps<"div">, { direction: "row", inline: false });
  const resolved = resolveFlexStyles(
    { direction, align, justify, alignContent, wrap, gap, rowGap, columnGap },
    className,
    style,
  );
  return (
    <Box {...(props as BoxProps<"div">)} display={inline ? "inline-flex" : "flex"} {...resolved} />
  );
}

function FlexItem<T extends ElementType = "div">({
  grow,
  shrink,
  basis,
  alignSelf,
  order,
  className,
  style,
  ...props
}: FlexItemProps<T>) {
  const resolved = resolveFlexItemStyles(
    { grow, shrink, basis, alignSelf, order },
    className,
    style,
  );
  return <Box {...(props as BoxProps<"div">)} {...resolved} />;
}

export const Flex = Object.assign(FlexRoot, { Item: FlexItem }) as (<T extends ElementType = "div">(
  props: FlexProps<T>,
) => ReactElement | null) & {
  Item: typeof FlexItem;
};
