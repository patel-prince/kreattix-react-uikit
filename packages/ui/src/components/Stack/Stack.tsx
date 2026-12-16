import { Children, Fragment, type ElementType, type ReactNode } from "react";
import {
  Flex,
  type FlexAlign,
  type FlexGapProp,
  type FlexJustify,
  type FlexProps,
  type FlexWrap,
} from "../Flex";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Stack.module.css";

export type StackDirection = "vertical" | "horizontal";

export interface StackOwnProps {
  direction?: StackDirection;
  gap?: FlexGapProp;
  align?: FlexAlign;
  justify?: FlexJustify;
  wrap?: FlexWrap;
  inline?: boolean;
  divider?: ReactNode;
}

export type StackProps<T extends ElementType = "div"> = StackOwnProps &
  Omit<FlexProps<T>, keyof StackOwnProps | "rowGap" | "columnGap">;

function StackRoot<T extends ElementType = "div">(rawProps: StackProps<T>) {
  const { direction, gap, align, justify, wrap, inline, divider, children, ...props } =
    useComponentProps("Stack", rawProps as StackProps<"div">, {
      direction: "vertical",
      gap: 3,
      inline: false,
    });

  const flexDirection = direction === "horizontal" ? "row" : "column";

  const content = divider
    ? Children.toArray(children).map((child, index, arr) => (
        <Fragment key={index}>
          {child}
          {index < arr.length - 1 ? <span className={styles.divider}>{divider}</span> : null}
        </Fragment>
      ))
    : children;

  return (
    <Flex
      direction={flexDirection}
      gap={gap}
      align={align}
      justify={justify}
      wrap={wrap}
      inline={inline}
      {...(props as FlexProps<"div">)}
    >
      {content}
    </Flex>
  );
}

export const Stack = StackRoot as <T extends ElementType = "div">(
  props: StackProps<T>,
) => React.ReactElement | null;
