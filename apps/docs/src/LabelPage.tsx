import {
  Box,
  Input,
  Label,
  Stack,
  Text,
  type BoxColor,
  type LabelProps,
  type LabelSize,
  type LabelIndicator,
  type LabelWeight,
  type LabelAlign,
  type LabelFamily,
  type LabelTransform,
  type LabelLineHeight,
  type LabelLetterSpacing,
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

const INDICATORS: readonly LabelIndicator[] = ["required", "optional", "none"];
const INDICATOR_EXAMPLES: readonly {
  indicator: LabelIndicator;
  title: string;
  description: string;
  fields: { name: string; required: boolean; optionalText?: string }[];
}[] = [
  {
    indicator: "required",
    title: "Required asterisk (default)",
    description: "Required fields display a red asterisk. Optional fields have no marker.",
    fields: [
      { name: "First name", required: true },
      { name: "Middle name", required: false },
    ],
  },
  {
    indicator: "optional",
    title: "Optional text",
    description: "Required fields have no marker. Optional fields display (optional).",
    fields: [
      { name: "Last name", required: true },
      { name: "Phone", required: false },
    ],
  },
  {
    indicator: "none",
    title: "No indicators",
    description: "Neither field displays a marker.",
    fields: [
      { name: "Address", required: true },
      { name: "Apartment", required: false },
    ],
  },
  {
    indicator: "optional",
    title: "Custom optional text",
    description: "Use your own text, including any punctuation or localization.",
    fields: [{ name: "Company", required: false, optionalText: "(not required)" }],
  },
];
const SIZES: readonly LabelSize[] = ["sm", "md", "lg"];
const WEIGHTS: readonly LabelWeight[] = ["normal", "medium", "semibold", "bold"];
const ALIGNS: readonly LabelAlign[] = ["left", "center", "right", "start", "end"];
const FAMILIES: readonly LabelFamily[] = ["sans", "mono"];
const TRANSFORMS: readonly LabelTransform[] = ["none", "uppercase", "lowercase", "capitalize"];
const HEIGHTS: readonly LabelLineHeight[] = ["tight", "normal", "relaxed"];
const SPACINGS: readonly LabelLetterSpacing[] = ["tight", "normal", "wide"];
const COLORS: readonly BoxColor[] = [
  "text",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "inverse",
  "primary-text",
  "success-text",
  "warning-text",
  "danger-text",
  "info-text",
];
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
      { key: "lineHeight", options: HEIGHTS },
      { key: "letterSpacing", options: SPACINGS },
    ],
  },
  {
    label: "Appearance & state",
    fields: [
      { key: "color", options: COLORS, responsive: false },
      { key: "required", options: [true, false], responsive: false },
      { key: "indicator", options: INDICATORS, responsive: false },
      { key: "optionalText", text: true, responsive: false, placeholder: "(optional)" },
      { key: "disabled", options: [true, false], responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = { content: "Email address" };
const PROPS: readonly PropRow[] = [
  ["size", "ResponsiveValue<sm | md | lg>", "md", "Label font size, 12/14/16px at default scale."],
  ["weight", "ResponsiveValue<normal | medium | semibold | bold>", "medium", "Font weight."],
  [
    "align",
    "ResponsiveValue<left | center | right | start | end>",
    "Inherit",
    "Text alignment; start/end follow writing direction.",
  ],
  ["family", "ResponsiveValue<sans | mono>", "Inherit", "Theme font family."],
  [
    "transform",
    "ResponsiveValue<none | uppercase | lowercase | capitalize>",
    "Inherit",
    "Visual text transformation.",
  ],
  [
    "lineHeight",
    "ResponsiveValue<tight | normal | relaxed>",
    "1.4",
    "Override the comfortable default line height.",
  ],
  ["letterSpacing", "ResponsiveValue<tight | normal | wide>", "Inherit", "Letter spacing."],
  [
    "color",
    "BoxColor",
    "text / muted when disabled",
    "Scalar foreground token. Explicit color takes precedence.",
  ],
  [
    "required",
    "boolean",
    "false",
    "Visual field state. Set required on the form control separately.",
  ],
  [
    "indicator",
    "LabelIndicator (required | optional | none)",
    "required",
    "Show a red asterisk on required fields, optional text on optional fields, or neither.",
  ],
  [
    "optionalText",
    "string",
    "(optional)",
    "Customize the optional-field marker, including punctuation or localization.",
  ],
  [
    "disabled",
    "boolean",
    "false",
    "Displays disabled appearance. Disable the form control separately.",
  ],
  [
    "htmlFor",
    "string",
    "Unset",
    "Matches the id of a labelable control. Alternatively wrap the control inside Label.",
  ],
  ["children", "ReactNode", "Unset", "Visible label text or labelable control content."],
];
type Sample = { id: string; label: string; props: LabelProps; attrs: string; content?: string };
function Examples({
  title,
  samples,
  description,
  columns,
}: {
  title: string;
  samples: readonly Sample[];
  description?: string;
  columns?: number;
}) {
  return (
    <section>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <Stack gap={3}>
        {description && (
          <Text size="sm" color="muted">
            {description}
          </Text>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: columns
              ? "repeat(" + columns + ", minmax(0, 1fr))"
              : "repeat(auto-fit, minmax(min(100%, 175px), 1fr))",
            gap: 12,
          }}
        >
          {samples.map(({ id, label, content, props }) => (
            <DemoCard key={id} label={label}>
              <Box
                minW={0}
                p={1}
                radius="xs"
                style={
                  props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined
                }
              >
                <Label {...props} data-label-sample={id}>
                  {content ?? "Email address"}
                </Label>
              </Box>
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={samples
            .map(
              ({ attrs, content }) =>
                "<Label" +
                (attrs ? " " + attrs : "") +
                ">" +
                (content ?? "Email address") +
                "</Label>",
            )
            .join("\n")}
        />
      </Stack>
    </section>
  );
}

export function LabelPage() {
  return (
    <Stack gap={8}>
      <LayoutPlayground
        name="Label"
        groups={GROUPS}
        defaults={DEFAULTS}
        labels={[]}
        description="Compose accessible form labels. Clicking the label focuses its associated input; required and disabled styling reflect the control's own state."
        renderPreview={({ content, ...props }) => (
          <Box
            w="full"
            minW={0}
            p={2}
            radius="xs"
            style={props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined}
          >
            <Stack gap={2}>
              <Label
                {...(props as LabelProps)}
                htmlFor="label-playground-input"
                data-testid="label-playground-preview"
              >
                {String(content ?? "")}
              </Label>
              <Input
                id="label-playground-input"
                placeholder="you@example.com"
                required={props.required === true}
                disabled={props.disabled === true}
                fullWidth
              />
            </Stack>
          </Box>
        )}
        formatCode={(_attrs, _item, { content, ...props }) => {
          const attrs = jsxProps(props);
          const inputAttrs =
            (props.required === true ? " required" : "") +
            (props.disabled === true ? " disabled" : "");
          return (
            'import { Label, Input, Stack } from "@kreattix/react-ui";\n\n<Stack gap={2}>\n  <Label htmlFor="email"' +
            (attrs ? " " + attrs : "") +
            ">{" +
            JSON.stringify(String(content ?? "")) +
            '}</Label>\n  <Input id="email"' +
            inputAttrs +
            ' placeholder="you@example.com" fullWidth />\n</Stack>'
          );
        }}
      />
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Form association and states
        </h2>
        <Stack gap={3}>
          <DemoCard
            label="Required field"
            description="Keep the native required input property as well as the visual marker."
          >
            <Stack gap={2} maxW={300}>
              <Label htmlFor="label-demo-required" required data-label-sample="required">
                Email
              </Label>
              <Input
                id="label-demo-required"
                type="email"
                required
                placeholder="you@example.com"
                fullWidth
              />
            </Stack>
            <ExampleCode
              code={
                '<Label htmlFor="email" required>Email</Label>\n<Input id="email" required type="email" />'
              }
            />
          </DemoCard>
          <DemoCard
            label="Disabled field"
            description="Disable the control; Label displays the accompanying visual state without blocking native events."
          >
            <Stack gap={2} maxW={300}>
              <Label htmlFor="label-demo-disabled" disabled data-label-sample="disabled">
                Username
              </Label>
              <Input id="label-demo-disabled" disabled placeholder="Unavailable" fullWidth />
            </Stack>
            <ExampleCode
              code={
                '<Label htmlFor="username" disabled>Username</Label>\n<Input id="username" disabled />'
              }
            />
          </DemoCard>
          <DemoCard
            label="Wrapped native control"
            description="Implicit label association also works with a single native labelable control."
          >
            <Label data-label-sample="wrapped">
              <input type="checkbox" /> Subscribe to updates
            </Label>
            <ExampleCode code={'<Label><input type="checkbox" /> Subscribe to updates</Label>'} />
          </DemoCard>
          <DemoCard
            label="Long field label"
            description="Labels wrap naturally; they are never truncated by the component."
          >
            <Stack gap={2} maxW={200}>
              <Label htmlFor="label-demo-long" required data-label-sample="long">
                Preferred contact email for account notifications
              </Label>
              <Input id="label-demo-long" required fullWidth />
            </Stack>
          </DemoCard>
        </Stack>
      </section>
      <section data-label-indicators>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Field indicators</h2>
        <Stack gap={3}>
          <Text size="sm" color="muted">
            Choose one convention for a form. The indicator is visual; the input's required state
            must still match the label.
          </Text>
          {INDICATOR_EXAMPLES.map(({ indicator, title, description, fields }) => (
            <DemoCard key={title} label={title} description={description}>
              <Box
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
                  gap: 16,
                }}
              >
                {fields.map(({ name, required, optionalText }) => {
                  const id = "label-indicator-" + name.toLowerCase().replace(/ /g, "-");
                  return (
                    <Stack key={id} gap={2}>
                      <Label
                        htmlFor={id}
                        required={required}
                        indicator={indicator}
                        optionalText={optionalText}
                      >
                        {name}
                      </Label>
                      <Input id={id} required={required} fullWidth />
                    </Stack>
                  );
                })}
              </Box>
              <ExampleCode
                code={fields
                  .map(({ name, required, optionalText }) => {
                    const id = name.toLowerCase().replace(/ /g, "-");
                    const attrs = jsxProps({
                      indicator,
                      ...(required ? { required } : {}),
                      ...(optionalText ? { optionalText } : {}),
                    });
                    return (
                      '<Label htmlFor="' +
                      id +
                      '" ' +
                      attrs +
                      ">" +
                      name +
                      '</Label>\n<Input id="' +
                      id +
                      '"' +
                      (required ? " required" : "") +
                      " />"
                    );
                  })
                  .join("\n\n")}
              />
            </DemoCard>
          ))}
          <ExampleCode
            code={
              '<ThemeProvider components={{ Label: { defaultProps: { indicator: "optional" } } }}>\n  {/* Form fields */}\n</ThemeProvider>'
            }
          />
        </Stack>
      </section>
      <Examples
        title="Sizes"
        samples={SIZES.map((size) => ({
          id: "size-" + size,
          label: size,
          attrs: 'size="' + size + '"',
          props: { size },
        }))}
      />
      <Examples
        title="Weights"
        samples={WEIGHTS.map((weight) => ({
          id: "weight-" + weight,
          label: weight,
          attrs: 'weight="' + weight + '"',
          props: { weight },
        }))}
      />
      <Examples
        title="Alignment"
        samples={ALIGNS.map((align) => ({
          id: "align-" + align,
          label: align,
          attrs: 'align="' + align + '" style={{ display: "block" }}',
          props: { align, style: { display: "block" } },
        }))}
      />
      <Examples
        title="Logical alignment (LTR and RTL)"
        columns={2}
        samples={(["ltr", "rtl"] as const).flatMap((dir) =>
          (["start", "end"] as const).map((align) => ({
            id: dir + "-" + align,
            label: dir.toUpperCase() + " " + align,
            attrs: 'dir="' + dir + '" align="' + align + '" style={{ display: "block" }}',
            props: { dir, align, style: { display: "block" } },
            content: dir === "rtl" ? "البريد الإلكتروني" : "Email address",
          })),
        )}
      />
      <Examples
        title="Font family"
        description="Choose a font family from the theme."
        samples={FAMILIES.map((family) => ({
          id: "family-" + family,
          label: family,
          attrs: 'family="' + family + '"',
          props: { family },
        }))}
      />
      <Examples
        title="Text transform"
        description="Change capitalization without changing the underlying text."
        samples={TRANSFORMS.map((transform) => ({
          id: "transform-" + transform,
          label: transform,
          attrs: 'transform="' + transform + '"',
          props: { transform },
        }))}
      />
      <Examples
        title="Line height"
        description="Compare the vertical spacing of the same two-line label."
        samples={HEIGHTS.map((lineHeight) => ({
          id: "height-" + lineHeight,
          label:
            lineHeight + " (" + { tight: "1.25", normal: "1.5", relaxed: "1.75" }[lineHeight] + ")",
          attrs: 'lineHeight="' + lineHeight + '" style={{ maxWidth: 125 }}',
          props: { lineHeight, style: { maxWidth: 125 } },
          content: "Preferred contact email",
        }))}
      />
      <Examples
        title="Letter spacing"
        description="Compare horizontal spacing between characters independently of line height."
        samples={SPACINGS.map((letterSpacing) => ({
          id: "spacing-" + letterSpacing,
          label:
            letterSpacing +
            " (" +
            { tight: "-0.025em", normal: "0em", wide: "0.05em" }[letterSpacing] +
            ")",
          attrs: 'letterSpacing="' + letterSpacing + '"',
          props: { letterSpacing },
          content: "Email address",
        }))}
      />
      <Examples
        title="Responsive typography"
        description="Keep labels readable at different breakpoints while preserving their native semantics."
        samples={[
          {
            id: "responsive",
            label: "Responsive size, weight and alignment",
            attrs:
              'size={{ xs: "sm", md: "lg" }} weight={{ xs: "normal", md: "bold" }} align={{ xs: "start", md: "end" }}',
            props: {
              size: { xs: "sm", md: "lg" },
              weight: { xs: "normal", md: "bold" },
              align: { xs: "start", md: "end" },
            },
          },
          {
            id: "fallback",
            label: "Default before md",
            attrs: 'size={{ md: "lg" }} weight={{ md: "semibold" }}',
            props: { size: { md: "lg" }, weight: { md: "semibold" } },
          },
        ]}
      />
      <Examples
        title="Colors"
        description="Color stays scalar. Use a readable foreground and background; raw palette values are not mixed."
        samples={COLORS.map((color) => ({
          id: "color-" + color,
          label: color,
          attrs: 'color="' + color + '"',
          props: { color },
        }))}
      />
      <PropsTable
        title="Label Props"
        rows={PROPS}
        description="Label renders a native label element and accepts its native HTML attributes, events, className, style and ref. Typography props accept responsive values at xs/sm/md/lg/xl; color and states are scalar. For accessibility, required and disabled properties also belong on the control."
      />
    </Stack>
  );
}
