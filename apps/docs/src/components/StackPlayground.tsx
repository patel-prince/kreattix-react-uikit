import { Box, Stack, type StackOwnProps } from "@kreattix/react-ui";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
import { DIRECTIONS, ALIGNS, JUSTIFIES, WRAPS, GAPS, CONTENT_ALIGNS } from "./StackExamples";
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Layout",
    fields: [
      { key: "direction", options: DIRECTIONS },
      { key: "align", options: ALIGNS },
      { key: "justify", options: JUSTIFIES },
      { key: "wrap", options: WRAPS },
      { key: "alignContent", options: CONTENT_ALIGNS },
      { key: "inline", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Gap and divider",
    fields: [
      { key: "gap", options: GAPS },
      { key: "divider", text: true, responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = { direction: "vertical", gap: 3 };
const LABELS = ["A", "B", "C"];
export function StackPlayground() {
  return (
    <LayoutPlayground
      name="Stack"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={LABELS}
      renderPreview={(root) => (
        <Stack
          {...(root as StackOwnProps)}
          bg="surface"
          border
          radius="md"
          p={2}
          style={{ minHeight: 160 }}
          data-testid="stack-playground-preview"
        >
          {LABELS.map((label) => (
            <Box key={label} bg="primary-subtle" border radius="xs" p={3}>
              {label}
            </Box>
          ))}
        </Stack>
      )}
    />
  );
}
