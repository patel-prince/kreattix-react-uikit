import { Box, Divider, Flex, Stack, type DividerProps } from "@kreattix/react-ui";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
import { ORIENTATIONS, VARIANTS, COLORS, LABEL_POSITIONS } from "./DividerExamples";
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "orientation", options: ORIENTATIONS, responsive: false },
      { key: "variant", options: VARIANTS, responsive: false },
      { key: "color", options: COLORS, responsive: false },
    ],
  },
  {
    label: "Label",
    fields: [
      {
        key: "label",
        text: true,
        placeholder: "Optional label (horizontal only)",
        responsive: false,
      },
      { key: "labelPosition", options: LABEL_POSITIONS, responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = {
  orientation: "horizontal",
  variant: "solid",
  color: "default",
  label: "OR",
  labelPosition: "center",
};
export function DividerPlayground() {
  return (
    <LayoutPlayground
      name="Divider"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Try both orientations, every line style and color, and optional horizontal labels. Copy the exact Divider JSX."
      formatCode={(attrs) =>
        'import { Divider } from "@kreattix/react-ui";\n\n<Divider' +
        (attrs ? " " + attrs : "") +
        " />"
      }
      renderPreview={(root) =>
        root.orientation === "vertical" ? (
          <Flex align="center" justify="center" gap={4} style={{ height: 100 }}>
            <Box>Left</Box>
            <Divider {...(root as DividerProps)} data-testid="divider-playground-preview" />
            <Box>Right</Box>
          </Flex>
        ) : (
          <Stack gap={4} w="full" style={{ minHeight: 100, justifyContent: "center" }}>
            <Box>Above content</Box>
            <Divider {...(root as DividerProps)} data-testid="divider-playground-preview" />
            <Box>Below content</Box>
          </Stack>
        )
      }
    />
  );
}
