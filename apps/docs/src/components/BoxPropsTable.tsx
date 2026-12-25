import type { BoxOwnProps } from "@kreattix/react-ui";
import { PropsTable, type PropRow } from "./PropsTable";

const BOX_PROPS: readonly PropRow<keyof BoxOwnProps>[] = [
  ["children", "ReactNode", "None", "Content rendered inside the Box."],
  ["as", "ElementType", "'div'", "Render as a different HTML element or React component."],
  [
    "asChild",
    "boolean",
    "false",
    "Use a single valid child as the rendered element and merge its props.",
  ],
  ["p", "BoxPadding | Responsive", "None", "Padding on all sides."],
  ["px", "BoxPadding | Responsive", "None", "Horizontal padding."],
  ["py", "BoxPadding | Responsive", "None", "Vertical padding."],
  ["pt", "BoxPadding | Responsive", "None", "Top padding."],
  ["pr", "BoxPadding | Responsive", "None", "Right padding."],
  ["pb", "BoxPadding | Responsive", "None", "Bottom padding."],
  ["pl", "BoxPadding | Responsive", "None", "Left padding."],
  ["ps", "BoxPadding | Responsive", "None", "Logical start padding; follows writing direction."],
  ["pe", "BoxPadding | Responsive", "None", "Logical end padding; follows writing direction."],
  ["m", "BoxSpace | Responsive", "None", "Margin on all sides."],
  ["mx", "BoxSpace | Responsive", "None", "Horizontal margin."],
  ["my", "BoxSpace | Responsive", "None", "Vertical margin."],
  ["mt", "BoxSpace | Responsive", "None", "Top margin."],
  ["mr", "BoxSpace | Responsive", "None", "Right margin."],
  ["mb", "BoxSpace | Responsive", "None", "Bottom margin."],
  ["ml", "BoxSpace | Responsive", "None", "Left margin."],
  ["ms", "BoxSpace | Responsive", "None", "Logical start margin; follows writing direction."],
  ["me", "BoxSpace | Responsive", "None", "Logical end margin; follows writing direction."],
  [
    "bg",
    "BoxBg (body, surface, surface-subtle, primary, primary-subtle, transparent, semantic solid/subtle)",
    "None",
    "Select a theme-aware background color token.",
  ],
  [
    "color",
    "BoxColor (text, muted, inverse, semantic colors, semantic -text variants)",
    "None",
    "Set the foreground color; choose an appropriate foreground/background contrast pair.",
  ],
  [
    "radius",
    "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'",
    "None",
    "Set the corner radius using theme tokens.",
  ],
  ["shadow", "'none' | 'sm' | 'md' | 'lg'", "None", "Set the Box elevation shadow."],
  ["border", "boolean", "false", "Enable the border on all four sides."],
  ["borderTop", "boolean", "false", "Enable the top border."],
  ["borderRight", "boolean", "false", "Enable the right-side border."],
  ["borderBottom", "boolean", "false", "Enable the bottom border."],
  ["borderLeft", "boolean", "false", "Enable the left-side border."],
  ["borderStart", "boolean", "false", "Enable the logical start border; flips in RTL."],
  ["borderEnd", "boolean", "false", "Enable the logical end border; flips in RTL."],
  [
    "borderColor",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'transparent'",
    "Theme border",
    "Set enabled border color; does not enable a border.",
  ],
  [
    "borderStyle",
    "'solid' | 'dashed' | 'dotted' | 'none'",
    "'solid'",
    "Style enabled borders; does not enable them.",
  ],
  [
    "borderWidth",
    "'thin' | 'medium' | 'thick'",
    "'thin'",
    "Set enabled border thickness; does not enable a border.",
  ],
  [
    "display",
    "BoxDisplay | Responsive",
    "None",
    "Set display behavior, including flex, grid and inline variants.",
  ],
  ["w", "BoxSizeValue | Responsive", "None", "Set width using the shared size scale."],
  ["h", "BoxSizeValue | Responsive", "None", "Set height using the shared size scale."],
  ["minW", "BoxSizeValue | Responsive", "None", "Set minimum width."],
  ["minH", "BoxSizeValue | Responsive", "None", "Set minimum height."],
  ["maxW", "BoxMaxSizeValue | Responsive", "None", "Set maximum width; none removes the limit."],
  ["maxH", "BoxMaxSizeValue | Responsive", "None", "Set maximum height; none removes the limit."],
  [
    "overflow",
    "'auto' | 'hidden' | 'scroll' | 'visible'",
    "None",
    "Control overflow on both axes.",
  ],
  ["overflowX", "'auto' | 'hidden' | 'scroll' | 'visible'", "None", "Control horizontal overflow."],
  ["overflowY", "'auto' | 'hidden' | 'scroll' | 'visible'", "None", "Control vertical overflow."],
  [
    "position",
    "'static' | 'relative' | 'absolute' | 'fixed' | 'sticky'",
    "None",
    "Choose positioning mode.",
  ],
  ["top", "0 | 'auto'", "None", "Set the top offset of a positioned Box."],
  ["right", "0 | 'auto'", "None", "Set the right offset of a positioned Box."],
  ["bottom", "0 | 'auto'", "None", "Set the bottom offset of a positioned Box."],
  ["left", "0 | 'auto'", "None", "Set the left offset of a positioned Box."],
  ["inset", "0 | 'auto'", "None", "Apply all four offsets; explicit side props override it."],
  [
    "zIndex",
    "0 | 10 | 20 | 30 | 40 | 50 | auto | dropdown | modal | toast",
    "None",
    "Control stacking order using numeric or named layer tokens.",
  ],
  [
    "cursor",
    "'default' | 'pointer' | 'text' | 'move' | 'grab' | 'not-allowed' | 'wait'",
    "None",
    "Set the pointer appearance over the Box.",
  ],
  [
    "textAlign",
    "'start' | 'center' | 'end' | 'justify'",
    "None",
    "Align inline text; start and end follow writing direction.",
  ],
  [
    "visuallyHidden",
    "boolean",
    "false",
    "Hide visual content while retaining it for assistive technology.",
  ],
];

export function BoxPropsTable() {
  return (
    <PropsTable
      title="Box Props"
      rows={BOX_PROPS}
      description={
        <>
          Responsive values use xs, sm, md, lg and xl. Box also accepts HTML props, ref and{" "}
          <code>data-*</code> attributes. <code>ThemeProvider</code> can set{" "}
          <code>components.Box.defaultProps</code>; built-in layout components share Box props.
        </>
      }
    />
  );
}
