import type { ElementType, ReactElement } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import { resolveGridStyles, resolveGridItemStyles } from "./Grid.styles";
import type { GridProps, GridItemProps } from "./Grid.types";
export type * from "./Grid.types";

function GridRoot<T extends ElementType = "div">(rawProps: GridProps<T>) {
  const {
    columns,
    rows,
    flow,
    align,
    justify,
    alignContent,
    justifyContent,
    templateColumns,
    templateRows,
    autoRows,
    autoColumns,
    gap,
    rowGap,
    columnGap,
    inline,
    className,
    style,
    ...props
  } = useComponentProps("Grid", rawProps as GridProps<"div">, { columns: 1, inline: false });
  const resolved = resolveGridStyles(
    {
      columns,
      rows,
      flow,
      align,
      justify,
      alignContent,
      justifyContent,
      templateColumns,
      templateRows,
      autoRows,
      autoColumns,
      gap,
      rowGap,
      columnGap,
    },
    className,
    style,
  );
  return (
    <Box {...(props as BoxProps<"div">)} display={inline ? "inline-grid" : "grid"} {...resolved} />
  );
}
function GridItem<T extends ElementType = "div">({
  colSpan,
  rowSpan,
  colStart,
  colEnd,
  rowStart,
  rowEnd,
  alignSelf,
  justifySelf,
  className,
  style,
  ...props
}: GridItemProps<T>) {
  const resolved = resolveGridItemStyles(
    { colSpan, rowSpan, colStart, colEnd, rowStart, rowEnd, alignSelf, justifySelf },
    className,
    style,
  );
  return <Box {...(props as BoxProps<"div">)} {...resolved} />;
}
export const Grid = Object.assign(GridRoot, { Item: GridItem }) as (<T extends ElementType = "div">(
  props: GridProps<T>,
) => ReactElement | null) & { Item: typeof GridItem };
