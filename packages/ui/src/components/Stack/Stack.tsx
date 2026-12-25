import { Children, Fragment, isValidElement, type ElementType, type ReactNode } from "react";
import {
  Flex,
  type FlexDirection,
  type FlexDirectionProp,
  type FlexProps,
  type FlexOwnProps,
} from "../Flex";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import { forEachResponsiveValue, isResponsive } from "../../utils/style";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Stack.module.css";

export type StackDirection = "vertical" | "horizontal";

export interface StackOwnProps extends Pick<
  FlexOwnProps,
  "gap" | "align" | "justify" | "wrap" | "inline"
> {
  direction?: ResponsiveValue<StackDirection>;
  divider?: ReactNode;
}

export type StackProps<T extends ElementType = "div"> = StackOwnProps &
  Omit<FlexProps<T>, keyof StackOwnProps | "rowGap" | "columnGap">;

function resolveDirection(direction: ResponsiveValue<StackDirection>): FlexDirectionProp {
  const map = (value: StackDirection): FlexDirection => (value === "horizontal" ? "row" : "column");
  if (!isResponsive(direction)) return map(direction);
  const result: Partial<Record<Breakpoint, FlexDirection>> = { xs: "column" };
  forEachResponsiveValue(direction, (breakpoint, value) => {
    result[breakpoint] = map(value);
  });
  return result;
}

function StackRoot<T extends ElementType = "div">(rawProps: StackProps<T>) {
  const { direction, gap, align, justify, wrap, inline, divider, children, ...props } =
    useComponentProps("Stack", rawProps as StackProps<"div">, {
      direction: "vertical",
      gap: 3,
      inline: false,
    });

  const flexDirection = resolveDirection(direction);

  const hasDivider =
    divider !== undefined && divider !== null && typeof divider !== "boolean" && divider !== "";
  const content = hasDivider
    ? Children.toArray(children).map((child, index, arr) => (
        <Fragment key={isValidElement(child) ? (child.key ?? index) : index}>
          {child}
          {index < arr.length - 1 ? (
            <div className={styles.divider} data-kx-stack-divider="">
              {divider}
            </div>
          ) : null}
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
