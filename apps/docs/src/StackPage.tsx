import { Stack } from "@kreattix/react-ui";
import { StackPlayground } from "./components/StackPlayground";
import { StackExamples } from "./components/StackExamples";
import { PropsTable, type PropRow } from "./components/PropsTable";
const PROPS: readonly PropRow[] = [
  [
    "direction",
    "vertical | horizontal | Responsive",
    "vertical",
    "Arrange children in a column or row.",
  ],
  [
    "gap",
    "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | Responsive",
    "3",
    "Space between adjacent children and dividers.",
  ],
  [
    "align",
    "start | center | end | stretch | baseline | Responsive",
    "Unset (stretch)",
    "Align items along the cross axis.",
  ],
  [
    "justify",
    "start | center | end | between | around | evenly | Responsive",
    "Unset (start)",
    "Distribute items along the main axis.",
  ],
  [
    "wrap",
    "nowrap | wrap | wrap-reverse | Responsive",
    "Unset (nowrap)",
    "Allow children to wrap into new lines.",
  ],
  ["inline", "boolean", "false", "Use inline-flex instead of flex."],
  ["divider", "ReactNode", "Unset", "Insert custom content between direct children only."],
  [
    "alignContent",
    "start | center | end | between | around | evenly | stretch | Responsive",
    "Unset (normal)",
    "Inherited Flex prop, aligns multiple wrapped lines.",
  ],
];
export function StackPage() {
  return (
    <Stack gap={8}>
      <StackPlayground />
      <StackExamples />
      <PropsTable
        title="Stack Props"
        rows={PROPS}
        description="Stack inherits Box and Flex props, except display, rowGap and columnGap. Responsive values use xs, sm, md, lg and xl."
      />
    </Stack>
  );
}
