import { useState } from "react";
import { CircleInfo } from "@kreattix/icons";
import {
  Box,
  Button,
  IconButton,
  ComponentDefaultsProvider,
  Flex,
  Stack,
  Tooltip,
  type TooltipColor,
  type TooltipVariant,
  type TooltipProps,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const SIDES = ["top", "right", "bottom", "left"] as const;
const ALIGNS = ["start", "center", "end"] as const;
const VARIANTS: TooltipVariant[] = ["solid", "soft", "outline"];
const COLORS: TooltipColor[] = [
  "inverse",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
];
const PRESETS: TooltipColor[] = [
  "red",
  "volcano",
  "orange",
  "amber",
  "gold",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "geekblue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "magenta",
  "pink",
  "rose",
];
const RADII = ["none", "sm", "md", "lg", "full"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const DEFAULTS: PlaygroundState = {};
const BUTTON_DEFAULTS = {
  Button: { defaultProps: { textColor: "default" } },
  IconButton: { defaultProps: { textColor: "default" } },
} as const;
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Content",
    fields: [{ key: "content", text: true, placeholder: "Helpful tooltip text" }],
  },
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "color", options: [...COLORS, ...PRESETS, "dark", "light"] },
      { key: "textColor", options: ["default", "auto", "light", "dark"] },
      { key: "size", options: SIZES },
      { key: "radius", options: RADII },
      { key: "arrow", options: [true, false] },
      { key: "maxWidth", numeric: true },
    ],
  },
  {
    label: "Placement",
    fields: [
      { key: "side", options: SIDES },
      { key: "align", options: ALIGNS },
      { key: "sideOffset", numeric: true, allowNegative: true },
      { key: "alignOffset", numeric: true, allowNegative: true },
      { key: "dir", options: ["ltr", "rtl"] },
    ],
  },
  {
    label: "Behavior",
    fields: [
      { key: "delay", numeric: true },
      { key: "closeDelay", numeric: true },
      { key: "closeOnClick", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "open", options: [true, false] },
    ],
  },
].map((group) => ({
  ...group,
  fields: group.fields.map((field) => ({ ...field, responsive: false })),
}));
const PROPS: readonly PropRow[] = [
  ["content", "ReactNode", "Required", "Supplementary, non-interactive information."],
  [
    "children",
    "ReactElement",
    "Required",
    "One focusable trigger that forwards its ref and event props.",
  ],
  [
    "variant",
    "'solid' | 'soft' | 'outline'",
    "'solid'",
    "Solid uses the selected color; soft uses a tint; outline uses the same soft tint with an accent border.",
  ],
  [
    "color",
    "Semantic, 21 presets, inverse, dark, light",
    "'inverse'",
    "Inverse follows the theme; dark and light are fixed monochrome choices.",
  ],
  [
    "textColor",
    "'default' | 'auto' | 'light' | 'dark'",
    "'default'",
    "Solid palette foreground. Default is white in light mode, black in dark mode; auto chooses contrast. Inverse/dark/light keep their paired foreground. Soft/outline use theme text.",
  ],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Padding and text scale."],
  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'", "Popup corners."],
  ["arrow", "boolean", "true", "Arrow matches popup fill and outline."],
  [
    "side",
    "'top' | 'right' | 'bottom' | 'left'",
    "'top'",
    "Preferred side; may flip to stay in the viewport.",
  ],
  ["align", "'start' | 'center' | 'end'", "'center'", "Logical alignment."],
  ["sideOffset", "number", "6", "Gap from trigger in pixels."],
  ["alignOffset", "number", "0", "Offset along the alignment axis."],
  ["dir", "'ltr' | 'rtl'", "Inherited", "Logical start/end alignment and popup text direction."],
  ["maxWidth", "number | string", "260", "Maximum width, constrained by the available viewport."],
  ["delay", "number", "200", "Hover open delay in milliseconds."],
  ["closeDelay", "number", "0", "Hover close delay in milliseconds."],
  ["closeOnClick", "boolean", "true", "Close on trigger click."],
  ["disabled", "boolean", "false", "Disable tooltip, not the trigger."],
  ["open", "boolean", "Unset", "Controlled visibility."],
  ["defaultOpen", "boolean", "false", "Initial uncontrolled visibility."],
  ["onOpenChange", "(open: boolean) => void", "Unset", "Visibility change callback."],
  ["className / style", "string / CSSProperties", "Unset", "Popup customization."],
  [
    "classNames / styles",
    "Partial<Record<'positioner' | 'popup' | 'arrow', ...>>",
    "Unset",
    "Named part overrides.",
  ],
];
function ControlsGallery({ colors, label }: { colors: TooltipColor[]; label: string }) {
  return (
    <section data-kx-tooltip-gallery={label}>
      <h2>{label === "semantic" ? "Variants and semantic colors" : "Preset colors"}</h2>
      {VARIANTS.map((variant) => (
        <DemoCard key={variant} label={variant} data-demo={variant}>
          <div
            style={{
              ...appearanceGrid,
              gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))",
              gap: 12,
            }}
          >
            {colors.map((color) => (
              <Tooltip
                key={color}
                color={color}
                variant={variant}
                content={variant + " " + color}
                delay={0}
              >
                <Button variant="outline" color="neutral" size="sm" data-demo={color}>
                  {color}
                </Button>
              </Tooltip>
            ))}
          </div>
        </DemoCard>
      ))}
      <Box as="p" color="muted" style={{ fontSize: 13 }}>
        Solid palette examples use white text in light mode and black text in dark mode by default.
        For bright colors with limited contrast, explicitly select textColor="auto" below. Outline
        uses the same soft fill with a selected-color border.
      </Box>
      <ExampleCode
        code={VARIANTS.flatMap((variant) =>
          colors.map(
            (color) =>
              '<Tooltip variant="' +
              variant +
              '" color="' +
              color +
              '" content="' +
              variant +
              " " +
              color +
              '" delay={0}>\n  <Button variant="outline" color="neutral" size="sm">' +
              color +
              "</Button>\n</Tooltip>",
          ),
        ).join("\n\n")}
      />
    </section>
  );
}
function ControlledExample() {
  const [open, setOpen] = useState(false);
  return (
    <Flex gap={3} wrap="wrap" align="center">
      <Tooltip content="Controlled information" open={open} onOpenChange={setOpen}>
        <Button variant="outline" color="neutral">
          Controlled trigger
        </Button>
      </Tooltip>
      <Button type="button" variant="outline" color="neutral" onClick={() => setOpen(true)}>
        Open tooltip
      </Button>
      <Button type="button" variant="outline" color="neutral" onClick={() => setOpen(false)}>
        Close tooltip
      </Button>
    </Flex>
  );
}
export function TooltipPage() {
  return (
    <ComponentDefaultsProvider components={BUTTON_DEFAULTS}>
      <Stack gap={8}>
        <LayoutPlayground
          name="Tooltip"
          groups={GROUPS}
          defaults={DEFAULTS}
          labels={["Tooltip"]}
          description="Hover or keyboard-focus a trigger. The default is a high-contrast inverse surface that follows light and dark themes."
          renderPreview={(state) => {
            const props = { content: "Helpful tooltip text", ...state } as TooltipProps;
            return (
              <Box p={8} style={{ minHeight: 180, display: "grid", placeItems: "center" }}>
                <Tooltip {...props}>
                  <Button>Hover or focus me</Button>
                </Tooltip>
              </Box>
            );
          }}
          formatCode={(_, __, state) =>
            'import { Button, Tooltip } from "@kreattix/react-ui";\n\n<Tooltip ' +
            jsxProps({ content: "Helpful tooltip text", ...state }) +
            ">\n  <Button>Hover or focus me</Button>\n</Tooltip>"
          }
        />
        <ControlsGallery colors={COLORS} label="semantic" />
        <ControlsGallery colors={PRESETS} label="preset" />
        <section data-kx-tooltip-gallery="auto">
          <h2>Automatic contrast (opt-in)</h2>
          <DemoCard
            label="textColor=auto"
            description="Use on solid palette colors when default mode-based text is not readable enough."
          >
            <Flex gap={3} wrap="wrap">
              {(["primary", "warning", "pink", "success"] as const).map((color) => (
                <Tooltip
                  key={color}
                  color={color}
                  textColor="auto"
                  content={"Auto contrast " + color}
                  delay={0}
                >
                  <Button variant="outline" color="neutral" size="sm">
                    {color}
                  </Button>
                </Tooltip>
              ))}
            </Flex>
            <ExampleCode
              code={
                '<Tooltip color="warning" textColor="auto" content="Auto contrast warning" delay={0}>\n  <Button variant="outline" color="neutral" size="sm">warning</Button>\n</Tooltip>'
              }
            />
          </DemoCard>
        </section>
        <section data-kx-tooltip-gallery="placement">
          <h2>Placements and alignment</h2>
          <DemoCard label="Outline arrow joins" data-demo="outline-joins">
            <Flex wrap="wrap" gap={3}>
              {SIDES.map((side) => (
                <Tooltip
                  key={side}
                  variant="outline"
                  color="danger"
                  content={"Danger outline " + side}
                  side={side}
                  delay={0}
                >
                  <Button variant="outline" color="neutral" size="sm">
                    {side} outline
                  </Button>
                </Tooltip>
              ))}
            </Flex>
            <ExampleCode
              code={SIDES.map(
                (side) =>
                  '<Tooltip variant="outline" color="danger" side="' +
                  side +
                  '" content="Danger outline ' +
                  side +
                  '" delay={0}>\n  <Button variant="outline" color="neutral" size="sm">' +
                  side +
                  " outline</Button>\n</Tooltip>",
              ).join("\n\n")}
            />
          </DemoCard>
          <DemoCard label="RTL alignment" data-demo="rtl">
            <Flex wrap="wrap" gap={3} justify="center">
              <Tooltip
                dir="ltr"
                side="top"
                align="start"
                content="Long tooltip text aligned to logical start"
                delay={0}
              >
                <Button variant="outline" color="neutral">
                  LTR
                </Button>
              </Tooltip>
              <Tooltip
                dir="rtl"
                side="top"
                align="start"
                content="Long tooltip text aligned to logical start"
                delay={0}
              >
                <Button variant="outline" color="neutral">
                  RTL
                </Button>
              </Tooltip>
            </Flex>
            <ExampleCode
              code={
                '<Tooltip dir="rtl" side="top" align="start" content="Long tooltip text aligned to logical start" delay={0}>\n  <Button variant="outline" color="neutral">RTL</Button>\n</Tooltip>'
              }
            />
          </DemoCard>
          <DemoCard label="All twelve placements">
            <Flex wrap="wrap" gap={3}>
              {SIDES.flatMap((side) =>
                ALIGNS.map((align) => (
                  <Tooltip
                    key={side + align}
                    side={side}
                    align={align}
                    content={side + " - " + align}
                    delay={0}
                  >
                    <Button variant="outline" color="neutral" size="sm">
                      {side}-{align}
                    </Button>
                  </Tooltip>
                )),
              )}
            </Flex>
            <ExampleCode
              code={SIDES.flatMap((side) =>
                ALIGNS.map(
                  (align) =>
                    '<Tooltip side="' +
                    side +
                    '" align="' +
                    align +
                    '" content="' +
                    side +
                    " - " +
                    align +
                    '" delay={0}>\n  <Button variant="outline" color="neutral" size="sm">' +
                    side +
                    "-" +
                    align +
                    "</Button>\n</Tooltip>",
                ),
              ).join("\n\n")}
            />
          </DemoCard>
        </section>
        <section data-kx-tooltip-gallery="configuration">
          <h2>Customization and states</h2>
          <div style={appearanceGrid}>
            <DemoCard label="Sizes">
              <Flex wrap="wrap" gap={2}>
                {SIZES.map((size) => (
                  <Tooltip key={size} size={size} content={size} delay={0}>
                    <Button variant="outline" color="neutral">
                      {size}
                    </Button>
                  </Tooltip>
                ))}
              </Flex>
            </DemoCard>
            <DemoCard label="Radius">
              <Flex wrap="wrap" gap={2}>
                {RADII.map((radius) => (
                  <Tooltip key={radius} radius={radius} content={radius} delay={0}>
                    <Button variant="outline" color="neutral">
                      {radius}
                    </Button>
                  </Tooltip>
                ))}
              </Flex>
            </DemoCard>
            <DemoCard label="Arrow and disabled">
              <Flex gap={2} wrap="wrap">
                <Tooltip arrow={false} content="No arrow" delay={0}>
                  <Button variant="outline" color="neutral">
                    No arrow
                  </Button>
                </Tooltip>
                <Tooltip disabled content="Hidden tooltip">
                  <Button variant="outline" color="neutral">
                    Disabled tooltip
                  </Button>
                </Tooltip>
              </Flex>
            </DemoCard>
            <DemoCard label="Fixed light/dark">
              <Flex wrap="wrap" gap={2}>
                {(["light", "dark"] as const).map((color) => (
                  <Tooltip key={color} color={color} content={color} delay={0}>
                    <Button variant="outline" color="neutral">
                      {color}
                    </Button>
                  </Tooltip>
                ))}
              </Flex>
            </DemoCard>
            <DemoCard label="Icon button">
              <Tooltip content="More information" delay={0}>
                <IconButton
                  aria-label="More information"
                  variant="outline"
                  color="neutral"
                  icon={<CircleInfo />}
                />
              </Tooltip>
            </DemoCard>
            <DemoCard label="Long content">
              <Tooltip
                maxWidth={180}
                content="A longer description that wraps at the available width, even on a small screen."
                delay={0}
              >
                <Button variant="outline" color="neutral">
                  Long content
                </Button>
              </Tooltip>
            </DemoCard>
          </div>
          <ExampleCode
            code={[
              ...SIZES.map(
                (size) =>
                  '<Tooltip size="' +
                  size +
                  '" content="' +
                  size +
                  '" delay={0}><Button variant="outline" color="neutral">' +
                  size +
                  "</Button></Tooltip>",
              ),
              ...RADII.map(
                (radius) =>
                  '<Tooltip radius="' +
                  radius +
                  '" content="' +
                  radius +
                  '" delay={0}><Button variant="outline" color="neutral">' +
                  radius +
                  "</Button></Tooltip>",
              ),
              ...["light", "dark"].map(
                (color) =>
                  '<Tooltip color="' +
                  color +
                  '" content="' +
                  color +
                  '" delay={0}><Button variant="outline" color="neutral">' +
                  color +
                  "</Button></Tooltip>",
              ),
              '<Tooltip disabled content="Hidden tooltip"><Button variant="outline" color="neutral">Disabled tooltip</Button></Tooltip>',
            ].join("\n\n")}
          />
          <DemoCard label="Controlled visibility">
            <ControlledExample />
            <ExampleCode
              code={
                'const [open, setOpen] = useState(false);\n\n<Tooltip content="Controlled information" open={open} onOpenChange={setOpen}>\n  <Button variant="outline" color="neutral">Controlled trigger</Button>\n</Tooltip>\n<Button type="button" variant="outline" color="neutral" onClick={() => setOpen(true)}>Open tooltip</Button>\n<Button type="button" variant="outline" color="neutral" onClick={() => setOpen(false)}>Close tooltip</Button>'
              }
            />
          </DemoCard>
          <ExampleCode
            code={
              '<Tooltip content="More information" delay={0}>\n  <IconButton aria-label="More information" variant="outline" color="neutral" icon={<CircleInfo />} />\n</Tooltip>\n\n<Tooltip arrow={false} content="No arrow" delay={0}>\n  <Button variant="outline" color="neutral">No arrow</Button>\n</Tooltip>\n\n<Tooltip maxWidth={180} content="A longer description that wraps at the available width, even on a small screen." delay={0}>\n  <Button variant="outline" color="neutral">Long content</Button>\n</Tooltip>'
            }
          />
        </section>
        <PropsTable
          title="Tooltip Props"
          rows={PROPS}
          description="All visual and interaction options. Use textColor=auto for high contrast on solid colors; the default inverse pairing is always black/white."
        />
        <DemoCard label="Accessibility">
          <Box as="p" color="muted">
            Tooltips complement accessible trigger names; they must not contain essential
            information or interactive controls. Keyboard focus opens the tooltip and Escape
            dismisses it. On touch, provide a visible label or a separate pressable help control;
            don't rely on hover alone. Interactive or long-form content belongs in a popover.
          </Box>
        </DemoCard>
      </Stack>
    </ComponentDefaultsProvider>
  );
}
