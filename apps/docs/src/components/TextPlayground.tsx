import { Box, Text, type TextProps } from "@kreattix/react-ui";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./LayoutPlayground";
import {
  SIZES,
  WEIGHTS,
  ALIGNS,
  FAMILIES,
  TRANSFORMS,
  COLORS,
  CLAMPS,
  LINE_HEIGHTS,
  LETTER_SPACINGS,
  LONG_TEXT,
} from "./TextExamples";

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Typography",
    fields: [
      { key: "content", text: true, responsive: false },
      { key: "size", options: SIZES },
      { key: "weight", options: WEIGHTS },
      { key: "align", options: ALIGNS },
      { key: "family", options: FAMILIES },
      { key: "transform", options: TRANSFORMS },
      { key: "lineHeight", options: LINE_HEIGHTS },
      { key: "letterSpacing", options: LETTER_SPACINGS },
    ],
  },
  {
    label: "Appearance",
    fields: [
      { key: "color", options: COLORS, responsive: false },
      { key: "italic", options: [true, false], responsive: false },
      { key: "underline", options: [true, false], responsive: false },
      { key: "strikethrough", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Overflow",
    fields: [
      { key: "truncate", options: [true, false], responsive: false },
      { key: "lineClamp", options: CLAMPS },
      { key: "as", options: ["p", "span", "strong"], responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = { content: LONG_TEXT, size: "md" };
export function TextPlayground() {
  return (
    <LayoutPlayground
      name="Text"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Try typography, appearance and overflow options. Configure individual breakpoints and copy the exact JSX."
      renderPreview={({ content, ...props }) => (
        <Box
          w="full"
          minW={0}
          style={props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined}
          radius="xs"
          p={2}
        >
          <Text {...(props as TextProps)} data-testid="text-playground-preview">
            {String(content ?? "")}
          </Text>
        </Box>
      )}
      formatCode={(_attrs, _item, { content, ...props }) => {
        const attrs = jsxProps(props);
        return (
          'import { Text } from "@kreattix/react-ui";\n\n<Text' +
          (attrs ? " " + attrs : "") +
          ">{" +
          JSON.stringify(String(content ?? "")) +
          "}</Text>"
        );
      }}
    />
  );
}
