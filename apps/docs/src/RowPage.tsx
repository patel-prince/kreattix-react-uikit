import { Stack } from "@kreattix/react-ui";
import { RowColExamples } from "./components/RowColExamples";
import { RowColPlayground } from "./components/RowColPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const ROW_PROPS: readonly PropRow[] = [
  [
    "columns",
    "12 | 24 | Responsive",
    "12",
    "Select the active number of equal tracks. Each Row has its own column count.",
  ],
  [
    "gutter",
    "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | Responsive",
    "0",
    "Spacing between columns and wrapped lines, using the shared spacing scale.",
  ],
  [
    "align",
    "start | center | end | stretch | baseline | Responsive",
    "stretch",
    "Cross-axis alignment of columns.",
  ],
  [
    "justify",
    "start | center | end | between | around | evenly | Responsive",
    "start",
    "Distribute remaining space in each row.",
  ],
];
const COL_PROPS: readonly PropRow[] = [
  [
    "span",
    "1-24 | full | Responsive",
    "full",
    "Width in tracks; capped at the active Row column count. Full always fills the row.",
  ],
  [
    "offset",
    "0-23 | Responsive",
    "0",
    "Skip tracks at the logical start, capped to leave room for the span.",
  ],
  [
    "order",
    "integer | Responsive",
    "0",
    "Visual ordering only. DOM, reading and keyboard order do not change.",
  ],
];

export function RowPage() {
  return (
    <Stack gap={8}>
      <RowColPlayground />
      <RowColExamples />
      <PropsTable
        title="Row Props"
        rows={ROW_PROPS}
        description="Row inherits Box props except display and wraps its direct Col children. Responsive values use xs, sm, md, lg and xl."
      />
      <PropsTable
        title="Col Props"
        rows={COL_PROPS}
        description="Col inherits Box props. Use span and offset for column sizing; nested Rows establish an independent 12- or 24-column layout."
      />
    </Stack>
  );
}
