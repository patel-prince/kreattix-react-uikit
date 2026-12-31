import { AlignCenter, AlignLeft, AlignRight, ChevronDown, Save } from "@kreattix/icons";
import {
  Box,
  Button,
  ButtonGroup,
  ComponentDefaultsProvider,
  Flex,
  IconButton,
  Stack,
  type ButtonColor,
  type ButtonGroupProps,
  type ButtonGroupGap,
  type ButtonRadius,
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost", "soft", "dashed", "link"];
const COLORS: ButtonColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
  "inverse",
];
const PRESET_COLORS: ButtonColor[] = [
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
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];
const SHAPES: ButtonShape[] = ["default", "round", "circle"];
const GAPS: ButtonGroupGap[] = ["none", "xs", "sm", "md", "lg"];
const CHILDREN = [
  { label: "Left", Icon: AlignLeft, iconName: "AlignLeft" },
  { label: "Center", Icon: AlignCenter, iconName: "AlignCenter" },
  { label: "Right", Icon: AlignRight, iconName: "AlignRight" },
] as const;

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "color", options: [...COLORS, ...PRESET_COLORS] },
      { key: "textColor", options: ["default", "auto", "light", "dark"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Layout",
    fields: [
      { key: "orientation", options: ["horizontal", "vertical"] },
      { key: "attached", options: [true, false] },
      { key: "gap", options: GAPS },
      { key: "fullWidth", options: [true, false] },
      { key: "block", options: [true, false] },
      { key: "dir", options: ["ltr", "rtl"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Size & shape",
    fields: [
      { key: "size", options: SIZES },
      { key: "radius", options: RADII },
      { key: "shape", options: SHAPES },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Interaction",
    fields: [
      { key: "disabled", options: [true, false] },
      { key: "aria-label", text: true, placeholder: "Group name" },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

const DEFAULTS: PlaygroundState = {};

const PROPS: readonly PropRow[] = [
  [
    "orientation",
    "'horizontal' | 'vertical'",
    "'horizontal'",
    "Lay out child controls in a row or column.",
  ],
  ["attached", "boolean", "true", "Join controls with shared borders and logical outer corners."],
  [
    "gap",
    "'none' | 'xs' | 'sm' | 'md' | 'lg'",
    "'sm'",
    "Spacing between detached controls; ignored while attached.",
  ],
  ["fullWidth", "boolean", "false", "Stretch the group to its available container width."],
  ["block", "boolean (alias for fullWidth)", "false", "Shortcut for fullWidth."],
  [
    "variant",
    "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
    "Unset",
    "Inherited child paint variant; explicit child props win.",
  ],
  [
    "color",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverse' | 21 preset colors",
    "Unset",
    "Inherited accent. Inverse follows the theme; preset colors use the shared palette.",
  ],
  [
    "textColor",
    "'default' | 'auto' | 'light' | 'dark'",
    "Unset",
    "Inherited Solid foreground. Default follows theme; auto keeps a readable text color stable through hover and press. Non-solid variants ignore this prop.",
  ],
  ["size", "'sm' | 'md' | 'lg'", "Unset", "Inherited child control size."],
  [
    "radius",
    "'none' | 'sm' | 'md' | 'lg' | 'full'",
    "Unset",
    "Inherited outer corner radius; attached groups square the shared edges.",
  ],
  [
    "shape",
    "'default' | 'round' | 'circle'",
    "Unset",
    "Inherited shape; circle is best for accessible icon-only controls.",
  ],
  [
    "disabled",
    "boolean",
    "Unset",
    "Inherited disabled state for Button and IconButton descendants; an explicit child prop wins.",
  ],
  ["classNames", "{ root }", "Unset", "Additional class for the group root."],
  ["styles", "{ root }", "Unset", "Inline styles for the group root."],
  ["className", "string", "Unset", "Native root class name."],
  ["style", "CSSProperties", "Unset", "Native root style, overriding styles.root."],
  ["children", "ReactNode", "Required", "Grouped controls."],
  ["aria-label", "string", "Unset", "Accessible name for the group."],
  ["dir", "'ltr' | 'rtl' | 'auto'", "Inherited", "Direction for logical corners and order."],
  ["ref", "Ref<HTMLDivElement>", "Unset", "Access the native group root."],
];
const SPLIT_PROPS: readonly PropRow[] = [
  ["trigger", "ReactNode", "Required", "Trailing control, typically an IconButton opening a menu."],
  ["children", "ReactNode", "Required", "Main action control(s)."],
  [
    "...groupProps",
    "Omit<ButtonGroupProps, 'attached' | 'gap'>",
    "Inherited",
    "Same group options except attached and gap. Split has its own 1px separation.",
  ],
];

function playgroundCode(state: PlaygroundState) {
  const circle = state.shape === "circle";
  const attrs = jsxProps(state);
  return [
    'import { Button, ButtonGroup } from "@kreattix/react-ui";',
    ...(circle ? ['import { AlignLeft, AlignCenter, AlignRight } from "@kreattix/icons";'] : []),
    "",
    "<ButtonGroup" + (attrs ? " " + attrs : "") + ">",
    ...CHILDREN.map(({ label, iconName }) =>
      circle
        ? "  <Button icon={<" + iconName + ' />} aria-label="' + label + '" />'
        : "  <Button>" + label + "</Button>",
    ),
    "</ButtonGroup>",
  ].join("\n");
}

function ButtonGroupPlayground() {
  return (
    <LayoutPlayground
      name="ButtonGroup"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Configure inherited child properties and connected or detached layout. Gap applies only to detached groups. Circle uses accessible icon-only controls. Select auto for readable Solid contrast; bright non-solid accents require checking the surface contrast."
      renderPreview={(state) => (
        <Flex w="full" align="center" justify="center" style={{ minHeight: "100%" }}>
          <ButtonGroup
            {...(state as Omit<ButtonGroupProps, "children">)}
            data-testid="buttongroup-playground-preview"
          >
            {CHILDREN.map(({ label, Icon }) =>
              state.shape === "circle" ? (
                <Button key={label} icon={<Icon />} aria-label={label} />
              ) : (
                <Button key={label}>{label}</Button>
              ),
            )}
          </ButtonGroup>
        </Flex>
      )}
      formatCode={(_, __, state) => playgroundCode(state)}
    />
  );
}

function ColorGallery({
  title,
  colors,
  kind,
}: {
  title: string;
  colors: readonly ButtonColor[];
  kind: "semantic" | "preset";
}) {
  const code = [
    'import { Button, ButtonGroup } from "@kreattix/react-ui";',
    'import { ChevronDown } from "@kreattix/icons";',
    "",
    colors
      .map(
        (color) =>
          `<ButtonGroup color="${color}">\n  <Button>${color}</Button>\n  <Button icon={<ChevronDown />} aria-label="${color} options" />\n</ButtonGroup>`,
      )
      .join("\n\n"),
  ].join("\n");

  return (
    <section data-kx-buttongroup-color-gallery={kind}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard
        label={`${colors.length} colors`}
        description="Each group changes only color; variant and textColor use package defaults."
      >
        <Flex gap={3} align="center" wrap="wrap">
          {colors.map((color) => (
            <ButtonGroup key={color} color={color}>
              <Button>{color}</Button>
              <Button icon={<ChevronDown />} aria-label={color + " options"} />
            </ButtonGroup>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode code={code} />
    </section>
  );
}

export function ButtonGroupPage() {
  // Preview the actual package defaults, not the docs app's accessibility overrides.
  return (
    <ComponentDefaultsProvider
      components={{
        Button: { defaultProps: { textColor: "default" } },
        IconButton: { defaultProps: { textColor: "default" } },
      }}
    >
      <Stack gap={8}>
        <ButtonGroupPlayground />

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
            Connected, vertical, and detached
          </h2>
          <p
            style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}
          >
            Attached groups share borders and keep rounded corners only on the outer ends. The
            corners use logical sides, so RTL keeps the correct shape. Set{" "}
            <code>attached=&#123;false&#125;</code> to add a gap. <code>block</code> is a shortcut
            for <code>fullWidth</code>. Use direct Button or IconButton children for connected
            styles. Tab and Shift+Tab follow the native focus order; the group does not implement
            arrow-key navigation.
          </p>
          <DemoCard label="Connected layouts" data-kx-buttongroup-connected="">
            <Flex gap={6} wrap="wrap" align="start">
              <ButtonGroup data-demo="horizontal">
                <Button>Left</Button>
                <Button>Center</Button>
                <Button>Right</Button>
              </ButtonGroup>
              <ButtonGroup data-demo="vertical" orientation="vertical">
                <Button>Top</Button>
                <Button>Middle</Button>
                <Button>Bottom</Button>
              </ButtonGroup>
              <ButtonGroup data-demo="detached" attached={false}>
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>
              <Box style={{ width: "100%" }}>
                <ButtonGroup data-demo="fullwidth" block>
                  <Button>Day</Button>
                  <Button>Week</Button>
                  <Button>Month</Button>
                </ButtonGroup>
              </Box>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`<ButtonGroup>\n  <Button>Left</Button>\n  <Button>Center</Button>\n  <Button>Right</Button>\n</ButtonGroup>\n<ButtonGroup orientation="vertical">\n  <Button>Top</Button>\n  <Button>Middle</Button>\n  <Button>Bottom</Button>\n</ButtonGroup>\n<ButtonGroup attached={false}>\n  <Button>One</Button>\n  <Button>Two</Button>\n  <Button>Three</Button>\n</ButtonGroup>\n<ButtonGroup block>\n  <Button>Day</Button>\n  <Button>Week</Button>\n  <Button>Month</Button>\n</ButtonGroup>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants and colors</h2>
          <p
            style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}
          >
            Group props pass to child <code>Button</code> and <code>IconButton</code> elements.
            Explicit props on a child still win. Non-solid variants use the selected accent
            directly; choose a color that provides sufficient contrast against the current surface.
            Bright accents such as info and success may not meet WCAG AA for normal text in every
            theme. Each example changes only the variant and uses the package defaults for other
            properties. The exact default accent may not meet WCAG AA in every variant and theme.
            Solid defaults to white text in light mode and black in dark mode; choose
            textColor="auto" for readable contrast.
          </p>
          <DemoCard
            label="Six variants"
            description="Each example changes only variant; all other visual props use their package defaults."
            data-kx-buttongroup-variants=""
          >
            <Stack gap={3}>
              {VARIANTS.map((variant) => (
                <ButtonGroup key={variant} data-demo={variant} variant={variant}>
                  <Button>One</Button>
                  <Button>Two</Button>
                  <Button>Three</Button>
                </ButtonGroup>
              ))}
            </Stack>
          </DemoCard>
          <ExampleCode
            code={VARIANTS.map(
              (variant) =>
                `<ButtonGroup variant="${variant}">\n  <Button>One</Button>\n  <Button>Two</Button>\n  <Button>Three</Button>\n</ButtonGroup>`,
            ).join("\n\n")}
          />
        </section>

        <ColorGallery title="Semantic Colors" colors={COLORS} kind="semantic" />
        <ColorGallery title="Preset Colors" colors={PRESET_COLORS} kind="preset" />

        <section data-kx-buttongroup-auto-contrast="">
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
            {'Auto Contrast (textColor="auto")'}
          </h2>
          <DemoCard
            label="Adaptive foreground"
            description="Explicit opt-in to adaptive Solid foreground; it remains stable on hover and press."
          >
            <ButtonGroup textColor="auto">
              <Button>One</Button>
              <Button>Two</Button>
            </ButtonGroup>
          </DemoCard>
          <ExampleCode
            code={`<ButtonGroup textColor="auto">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
            Sizes, shapes, and radius
          </h2>
          <DemoCard label="Control sizing" data-kx-buttongroup-sizes="">
            <Stack gap={4}>
              <Flex gap={4} wrap="wrap" align="center">
                {SIZES.map((s) => (
                  <ButtonGroup key={s} data-demo={`size-${s}`} size={s}>
                    <Button>One</Button>
                    <Button>Two</Button>
                  </ButtonGroup>
                ))}
              </Flex>
              <Flex gap={4} wrap="wrap" align="center">
                <ButtonGroup data-demo="shape-round" shape="round">
                  <Button>Round</Button>
                  <Button>Group</Button>
                </ButtonGroup>
                <ButtonGroup data-demo="radius-full" radius="full">
                  <Button>Pill</Button>
                  <Button>Group</Button>
                </ButtonGroup>
              </Flex>
            </Stack>
          </DemoCard>
          <ExampleCode
            code={[
              ...SIZES.map(
                (size) =>
                  `<ButtonGroup size="${size}">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>`,
              ),
              `<ButtonGroup shape="round">\n  <Button>Round</Button>\n  <Button>Group</Button>\n</ButtonGroup>`,
              `<ButtonGroup radius="full">\n  <Button>Pill</Button>\n  <Button>Group</Button>\n</ButtonGroup>`,
            ].join("\n\n")}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Disabled group</h2>
          <p
            style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}
          >
            Set <code>disabled</code> on the group to disable its Button and IconButton descendants
            by default. An explicit child prop wins, and nested groups merge their defaults.
          </p>
          <DemoCard label="Inherited disabled state" data-kx-buttongroup-disabled="">
            <Flex gap={4} wrap="wrap">
              <ButtonGroup data-demo="disabled" disabled>
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`<ButtonGroup disabled>\n  <Button>One</Button>\n  <Button>Two</Button>\n  <Button>Three</Button>\n</ButtonGroup>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>With IconButtons</h2>
          <DemoCard label="Icon-only group" data-kx-buttongroup-icons="">
            <Flex gap={4} wrap="wrap" align="center">
              <ButtonGroup data-demo="icons">
                <IconButton icon={<AlignLeft />} aria-label="Align Left" />
                <IconButton icon={<AlignCenter />} aria-label="Align Center" />
                <IconButton icon={<AlignRight />} aria-label="Align Right" />
              </ButtonGroup>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`import { AlignLeft, AlignCenter, AlignRight } from "@kreattix/icons";\n\n<ButtonGroup>\n  <IconButton icon={<AlignLeft />} aria-label="Align Left" />\n  <IconButton icon={<AlignCenter />} aria-label="Align Center" />\n  <IconButton icon={<AlignRight />} aria-label="Align Right" />\n</ButtonGroup>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Split button</h2>
          <p
            style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}
          >
            <code>ButtonGroup.Split</code> joins the main action to a trailing <code>trigger</code>{" "}
            with a 1px gap between them. The inner corners use half of the button radius at the
            connection point. Use two controls: a main action and a separately focusable trigger
            (for example, a menu button with an accessible name).
          </p>
          <DemoCard label="Main action and trailing trigger" data-kx-buttongroup-split="">
            <Flex gap={4} wrap="wrap" align="center">
              <ButtonGroup.Split
                data-demo="split"
                trigger={<IconButton icon={<ChevronDown />} aria-label="More save options" />}
              >
                <Button icon={<Save />}>Save</Button>
              </ButtonGroup.Split>
              <ButtonGroup.Split
                data-demo="split-outline"
                variant="outline"
                trigger={<Button>More</Button>}
              >
                <Button>Publish</Button>
              </ButtonGroup.Split>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`import { ChevronDown, Save } from "@kreattix/icons";\n\n<ButtonGroup.Split\n  trigger={<IconButton icon={<ChevronDown />} aria-label="More save options" />}\n>\n  <Button icon={<Save />}>Save</Button>\n</ButtonGroup.Split>\n\n<ButtonGroup.Split variant="outline" trigger={<Button>More</Button>}>\n  <Button>Publish</Button>\n</ButtonGroup.Split>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>RTL</h2>
          <p
            style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}
          >
            Attached borders and corners flip with the direction of the group.
          </p>
          <DemoCard label="Right-to-left group" data-kx-buttongroup-rtl="">
            <Flex gap={4} wrap="wrap">
              <ButtonGroup data-demo="rtl" dir="rtl">
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`<ButtonGroup dir="rtl">\n  <Button>One</Button>\n  <Button>Two</Button>\n  <Button>Three</Button>\n</ButtonGroup>`}
          />
        </section>

        <PropsTable
          title="ButtonGroup props"
          rows={PROPS}
          description={
            <>
              The root accepts native div attributes and a ref, and has <code>role="group"</code>,{" "}
              <code>data-kx-buttongroup</code>, <code>data-orientation</code> and (when connected){" "}
              <code>data-attached</code>. Name the group for assistive technology. ThemeProvider can
              set <code>components.ButtonGroup.defaultProps</code>.
            </>
          }
        />
        <PropsTable
          title="ButtonGroup.Split props"
          rows={SPLIT_PROPS}
          description="Split joins main actions and a trailing trigger with a 1px gap and half-radius inner corners."
        />
      </Stack>
    </ComponentDefaultsProvider>
  );
}
