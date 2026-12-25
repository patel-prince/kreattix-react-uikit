import { Grid, type GridOwnProps, type GridItemOwnProps } from "@kreattix/react-ui";
import { TRACKS } from "./GridTrackExamples";
import { FLOWS, ALIGNS, JUSTIFIES } from "./GridFlowExamples";
import { GAPS } from "./GridGapExamples";
import { CONTENT_ALIGNS, SELF_ALIGNS } from "./GridAdvancedExamples";
import { SPANS } from "./GridItemExamples";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
const LINES = [
  "auto",
  ...Array.from({ length: 13 }, (_, i) => i + 1),
  ...Array.from({ length: 13 }, (_, i) => -(i + 1)),
];
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Layout",
    fields: [
      { key: "columns", options: TRACKS },
      { key: "rows", options: TRACKS },
      { key: "flow", options: FLOWS },
      { key: "align", options: ALIGNS },
      { key: "justify", options: JUSTIFIES },
      { key: "alignContent", options: CONTENT_ALIGNS },
      { key: "justifyContent", options: CONTENT_ALIGNS },
      { key: "inline", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Tracks",
    fields: [
      { key: "templateColumns", text: true },
      { key: "templateRows", text: true },
      { key: "autoRows", text: true },
      { key: "autoColumns", text: true },
    ],
  },
  {
    label: "Gap",
    fields: [
      { key: "gap", options: GAPS },
      { key: "rowGap", options: GAPS },
      { key: "columnGap", options: GAPS },
    ],
  },
  {
    label: "Grid.Item",
    item: true,
    fields: [
      { key: "colSpan", options: SPANS },
      { key: "rowSpan", options: SPANS },
      { key: "colStart", options: LINES },
      { key: "colEnd", options: LINES },
      { key: "rowStart", options: LINES },
      { key: "rowEnd", options: LINES },
      { key: "alignSelf", options: SELF_ALIGNS },
      { key: "justifySelf", options: SELF_ALIGNS },
    ],
  },
];
const DEFAULTS: PlaygroundState = { columns: 3, gap: 3 };
const LABELS = ["A", "B", "C", "D", "E", "F"];
export function GridPlayground() {
  return (
    <LayoutPlayground
      name="Grid"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={LABELS}
      renderPreview={(root, item) => (
        <Grid
          {...(root as GridOwnProps)}
          bg="surface"
          border
          radius="md"
          p={2}
          style={{ minHeight: 160 }}
          data-testid="grid-playground-preview"
        >
          {LABELS.map((label) => (
            <Grid.Item
              key={label}
              {...(label === "B" ? (item as GridItemOwnProps) : {})}
              bg="primary-subtle"
              border
              radius="xs"
              p={3}
              data-grid-playground-item={label}
            >
              {label}
            </Grid.Item>
          ))}
        </Grid>
      )}
    />
  );
}
