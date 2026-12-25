import { PropsTable, type PropRow } from "./PropsTable";
const tracks = "1..12 | 'none' | Responsive";
const gaps = "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12";
const ROOT_PROPS: readonly PropRow[] = [
  ["columns", tracks, "1", "Number of equal-width explicit column tracks."],
  ["rows", tracks, "Unset", "Number of equal-height explicit row tracks."],
  [
    "flow",
    "'row' | 'col' | 'dense' | 'row-dense' | 'col-dense' | Responsive",
    "Unset (row)",
    "How auto-placed items populate the grid.",
  ],
  [
    "align",
    "'start' | 'center' | 'end' | 'stretch' | Responsive",
    "Unset (stretch)",
    "Align items along the block axis.",
  ],
  [
    "justify",
    "'start' | 'center' | 'end' | 'stretch' | Responsive",
    "Unset (stretch)",
    "Align items along the inline axis.",
  ],
  [
    "alignContent",
    "start | center | end | stretch | between | around | evenly | Responsive",
    "Unset (normal)",
    "Align the grid tracks along the block axis.",
  ],
  [
    "justifyContent",
    "start | center | end | stretch | between | around | evenly | Responsive",
    "Unset (normal)",
    "Align the grid tracks along the inline axis.",
  ],
  [
    "templateColumns",
    "CSS track list | Responsive",
    "Unset",
    "Custom column tracks; overrides columns at the same breakpoint.",
  ],
  [
    "templateRows",
    "CSS track list | Responsive",
    "Unset",
    "Custom row tracks; overrides rows at the same breakpoint.",
  ],
  ["autoRows", "CSS track size list | Responsive", "Unset (auto)", "Size implicitly created rows."],
  [
    "autoColumns",
    "CSS track size list | Responsive",
    "Unset (auto)",
    "Size implicitly created columns.",
  ],
  ["gap", gaps + " | Responsive", "Unset (0)", "Space between rows and columns."],
  ["rowGap", gaps + " | Responsive", "Unset", "Override row spacing."],
  ["columnGap", gaps + " | Responsive", "Unset", "Override column spacing."],
  ["inline", "boolean", "false", "Use inline-grid instead of block grid."],
];
const ITEM_PROPS: readonly PropRow[] = [
  [
    "colStart",
    "Non-zero integer | auto | Responsive",
    "Unset",
    "Start column line; can combine with colSpan.",
  ],
  [
    "colEnd",
    "Non-zero integer | auto | Responsive",
    "Unset",
    "End column line; two explicit lines override colSpan.",
  ],
  [
    "rowStart",
    "Non-zero integer | auto | Responsive",
    "Unset",
    "Start row line; can combine with rowSpan.",
  ],
  [
    "rowEnd",
    "Non-zero integer | auto | Responsive",
    "Unset",
    "End row line; two explicit lines override rowSpan.",
  ],
  [
    "alignSelf",
    "auto | start | center | end | stretch | Responsive",
    "Unset (auto)",
    "Override block-axis item alignment.",
  ],
  [
    "justifySelf",
    "auto | start | center | end | stretch | Responsive",
    "Unset (auto)",
    "Override inline-axis item alignment.",
  ],
  [
    "colSpan",
    "1..12 | 'full' | Responsive",
    "Unset",
    "Span the specified number of columns or the full explicit grid.",
  ],
  [
    "rowSpan",
    "1..12 | 'full' | Responsive",
    "Unset",
    "Span the specified number of rows or the full explicit grid.",
  ],
];
export function GridPropsTables() {
  return (
    <>
      <PropsTable
        title="Grid Props"
        rows={ROOT_PROPS}
        description="Grid inherits Box props except display. Responsive values use xs, sm, md, lg and xl."
      />
      <PropsTable
        title="Grid.Item Props"
        rows={ITEM_PROPS}
        description="Grid.Item inherits Box props."
      />
    </>
  );
}
