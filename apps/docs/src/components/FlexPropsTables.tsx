import { PropsTable, type PropRow } from "./PropsTable";

const spacingType = "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12";

const ROOT_PROPS: readonly PropRow[] = [
  [
    "direction",
    "'row' | 'row-reverse' | 'column' | 'column-reverse' | Responsive",
    "'row'",
    "Main axis and visual order.",
  ],
  [
    "align",
    "'start' | 'center' | 'end' | 'stretch' | 'baseline' | Responsive",
    "Unset (stretch)",
    "Cross-axis alignment of items.",
  ],
  [
    "justify",
    "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' | Responsive",
    "Unset (start)",
    "Distribute items along the main axis.",
  ],
  [
    "alignContent",
    "start | center | end | between | around | evenly | stretch | Responsive",
    "Unset (stretch)",
    "Distribute multiple flex lines along the cross axis.",
  ],
  [
    "wrap",
    "'nowrap' | 'wrap' | 'wrap-reverse' | Responsive",
    "Unset (nowrap)",
    "Whether items wrap onto new lines.",
  ],
  ["gap", spacingType + " | Responsive", "Unset (0)", "Spacing between items along both axes."],
  [
    "rowGap",
    spacingType + " | Responsive",
    "Unset",
    "Overrides row spacing from gap when provided.",
  ],
  [
    "columnGap",
    spacingType + " | Responsive",
    "Unset",
    "Overrides column spacing from gap when provided.",
  ],
  ["inline", "boolean", "false", "Use inline-flex rather than block flex."],
];

const ITEM_PROPS: readonly PropRow[] = [
  [
    "grow",
    "boolean | non-negative number | Responsive",
    "Unset (0)",
    "Allow item to use remaining main-axis space.",
  ],
  [
    "shrink",
    "boolean | non-negative number | Responsive",
    "Unset (1)",
    "Allow item to shrink when space is limited.",
  ],
  [
    "basis",
    "BoxSizeValue (except screen) | percentage | Responsive",
    "Unset (auto)",
    "Initial main-axis size.",
  ],
  [
    "alignSelf",
    "'auto' | 'start' | 'center' | 'end' | 'stretch' | 'baseline' | Responsive",
    "Unset (auto)",
    "Override the container's cross-axis alignment.",
  ],
  ["order", "number", "Unset (0)", "Visual order; DOM reading order is unchanged."],
];

export function FlexPropsTables() {
  return (
    <>
      <PropsTable
        title="Flex Props"
        rows={ROOT_PROPS}
        description="Flex inherits Box props except display. Responsive values use xs, sm, md, lg and xl. Unset defaults describe native CSS behavior."
      />
      <PropsTable
        title="Flex.Item Props"
        rows={ITEM_PROPS}
        description="Flex.Item inherits Box props. Responsive values use xs, sm, md, lg and xl (except order). Basis uses Box size tokens except screen, plus percentages. Defaults describe native behavior."
      />
    </>
  );
}
