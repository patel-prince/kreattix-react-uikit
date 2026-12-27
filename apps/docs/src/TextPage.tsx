import { Stack } from "@kreattix/react-ui";
import { TextExamples } from "./components/TextExamples";
import { TextPlayground } from "./components/TextPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const PROPS: readonly PropRow[] = [
  ["size", "ResponsiveValue<xs | sm | md | lg | xl>", "md", "Font size on the shared theme scale."],
  ["weight", "ResponsiveValue<normal | medium | semibold | bold>", "Inherit", "Font weight."],
  [
    "align",
    "ResponsiveValue<left | center | right | justify | start | end>",
    "Inherit",
    "Logical start/end adapt to the writing direction; left/right remain physical.",
  ],
  ["family", "ResponsiveValue<sans | mono>", "Inherit", "Theme font family."],
  [
    "transform",
    "ResponsiveValue<uppercase | lowercase | capitalize | none>",
    "Inherit",
    "Visual text transformation without changing content.",
  ],
  [
    "lineHeight",
    "ResponsiveValue<tight | normal | relaxed>",
    "normal (1.5)",
    "Set unitless line height (1.25, 1.5 or 1.75).",
  ],
  [
    "letterSpacing",
    "ResponsiveValue<tight | normal | wide>",
    "Inherit",
    "Set letter spacing in em (-0.025, 0 or 0.05).",
  ],
  ["italic", "boolean", "false", "Italic font style."],
  ["underline", "boolean", "false", "Underline text; can combine with strikethrough."],
  ["strikethrough", "boolean", "false", "Strike through text; can combine with underline."],
  ["truncate", "boolean", "false", "Single-line ellipsis within a constrained width."],
  [
    "lineClamp",
    "ResponsiveValue<1 | 2 | 3 | 4 | 5 | 6 | none>",
    "Unset",
    "Limit visible lines. At an explicit breakpoint, lineClamp takes precedence over truncate; none removes clipping.",
  ],
  ["as", "ElementType", "p", "Choose a semantic element such as span, strong or p."],
  [
    "color",
    "BoxColor (responsive)",
    "Inherit",
    "Inherited Box color tokens. Use readable text variants on matching backgrounds.",
  ],
];

export function TextPage() {
  return (
    <Stack gap={8}>
      <TextPlayground />
      <TextExamples />
      <PropsTable
        title="Text Props"
        rows={PROPS}
        description="Responsive props accept a scalar or an xs/sm/md/lg/xl map. Text inherits Box props, including spacing, sizing, style, as and asChild. Custom foreground and background combinations should be checked for contrast. Truncation changes visual display only; the original text remains available."
      />
    </Stack>
  );
}
