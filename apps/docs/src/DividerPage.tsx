import { Stack } from "@kreattix/react-ui";
import { DividerPlayground } from "./components/DividerPlayground";
import { DividerExamples } from "./components/DividerExamples";
import { PropsTable, type PropRow } from "./components/PropsTable";
const PROPS: readonly PropRow[] = [
  [
    "orientation",
    "horizontal | vertical",
    "horizontal",
    "Direction of the separator. Vertical dividers stretch in a flex row and are at least one text line tall.",
  ],
  [
    "variant",
    "solid | dashed | dotted",
    "solid",
    "Line style, applied to plain dividers and both label lines.",
  ],
  [
    "color",
    "default | muted | primary | success | warning | danger | info",
    "default",
    "Use a design-system line color. Non-default labels use the same unmodified color token.",
  ],
  [
    "label",
    "ReactNode",
    "Unset",
    "Optional horizontal label. Text and numbers are announced as the separator name. Use aria-label for a non-text label.",
  ],
  [
    "labelPosition",
    "start | center | end",
    "center",
    "Logical position of the label. Start and end switch sides in RTL.",
  ],
];
export function DividerPage() {
  return (
    <Stack gap={8}>
      <DividerPlayground />
      <DividerExamples />
      <PropsTable
        title="Divider Props"
        rows={PROPS}
        description="Divider inherits Box props, including spacing, sizing, as and asChild. Labels are horizontal only; use as='hr' for an unlabeled native separator. Use aria-hidden for a purely decorative divider. For custom backgrounds, check the foreground and line contrast."
      />
    </Stack>
  );
}
