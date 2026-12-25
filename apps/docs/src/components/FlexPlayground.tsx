import { Flex, type FlexOwnProps, type FlexItemOwnProps } from "@kreattix/react-ui";
import { ALIGNS, DIRECTIONS, GAPS, JUSTIFIES, WRAPS } from "./FlexExampleTokens";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";

const BASIS = [
  ...Array.from({ length: 11 }, (_, i) => i),
  ...Array.from({ length: 10 }, (_, i) => (i + 1) * 100),
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "auto",
  "full",
  "25%",
  "50%",
  "75%",
];
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Layout",
    fields: [
      { key: "direction", options: DIRECTIONS },
      { key: "align", options: ALIGNS },
      { key: "justify", options: JUSTIFIES },
      { key: "alignContent", options: [...JUSTIFIES, "stretch"] },
      { key: "wrap", options: WRAPS },
      { key: "inline", options: [true, false], responsive: false },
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
    label: "Flex.Item",
    item: true,
    fields: [
      { key: "grow", numeric: true },
      { key: "shrink", numeric: true },
      { key: "basis", options: BASIS },
      { key: "alignSelf", options: ["auto", ...ALIGNS] },
      { key: "order", numeric: true, responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = { direction: "row", align: "center", gap: 3 };
const LABELS = ["A", "B", "C"];
export function FlexPlayground() {
  return (
    <LayoutPlayground
      name="Flex"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={LABELS}
      renderPreview={(root, item) => (
        <Flex
          {...(root as FlexOwnProps)}
          bg="surface"
          border
          radius="md"
          p={2}
          style={{ minHeight: 160 }}
          data-testid="flex-playground-preview"
        >
          {LABELS.map((label) => (
            <Flex.Item
              key={label}
              {...(label === "B" ? (item as FlexItemOwnProps) : {})}
              bg="primary-subtle"
              border
              radius="xs"
              p={3}
              data-playground-item={label}
            >
              {label}
            </Flex.Item>
          ))}
        </Flex>
      )}
    />
  );
}
