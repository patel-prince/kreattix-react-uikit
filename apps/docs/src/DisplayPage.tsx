import type { ElementType } from "react";
import {
  Box,
  Display,
  Heading,
  Stack,
  Text,
  type BoxColor,
  type DisplayProps,
  type DisplaySize,
  type DisplayWeight,
  type DisplayAlign,
  type DisplayFamily,
  type DisplayTransform,
  type DisplayLineHeight,
  type DisplayLetterSpacing,
  type DisplayLineClamp,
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

const SIZES: readonly DisplaySize[] = [1, 2, 3, 4, 5];
const WEIGHTS: readonly DisplayWeight[] = [
  "thin",
  "regular",
  "medium",
  "semibold",
  "bold",
  "extrabold",
];
const ALIGNS: readonly DisplayAlign[] = ["left", "center", "right", "start", "end"];
const FAMILIES: readonly DisplayFamily[] = ["sans", "mono"];
const TRANSFORMS: readonly DisplayTransform[] = ["none", "uppercase", "lowercase", "capitalize"];
const HEIGHTS: readonly DisplayLineHeight[] = ["tight", "normal", "relaxed"];
const SPACINGS: readonly DisplayLetterSpacing[] = ["tight", "normal", "wide"];
const CLAMPS: readonly DisplayLineClamp[] = [1, 2, 3, 4, 5, 6, "none"];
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
const LONG = "Build beautiful, accessible experiences for everyone, everywhere.";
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
    label: "Appearance",
    fields: [
      { key: "color", options: COLORS, responsive: false },
      ...["italic", "underline", "strikethrough"].map((key) => ({
        key,
        options: [true, false],
        responsive: false,
      })),
    ],
  },
  {
    label: "Overflow & semantics",
    fields: [
      { key: "truncate", options: [true, false], responsive: false },
      { key: "lineClamp", options: CLAMPS },
      {
        key: "as",
        options: ["div", "p", "span", "h1", "h2", "h3", "h4", "h5", "h6"],
        responsive: false,
      },
    ],
  },
];
const DEFAULTS: PlaygroundState = { content: "Make it matter." };
const PROPS: readonly PropRow[] = [
  [
    "size",
    "ResponsiveValue<1 | 2 | 3 | 4 | 5>",
    "2",
    "Numeric display scale: 1=36px, 2=48px, 3=60px, 4=72px, 5=96px at default scale.",
  ],
  [
    "weight",
    "ResponsiveValue<thin | regular | medium | semibold | bold | extrabold>",
    "bold",
    "Font weight.",
  ],
  [
    "align",
    "ResponsiveValue<left | center | right | start | end>",
    "Inherit",
    "Logical start and end adapt to writing direction.",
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
    "1.1",
    "Override the compact display line height.",
  ],
  [
    "letterSpacing",
    "ResponsiveValue<tight | normal | wide>",
    "-0.025em",
    "Override the default tight tracking.",
  ],
  ["color", "BoxColor", "Inherit", "Scalar foreground color. Choose a suitable background."],
  ["italic", "boolean", "false", "Italic text."],
  ["underline", "boolean", "false", "Underline text."],
  ["strikethrough", "boolean", "false", "Strike through text; can combine with underline."],
  ["truncate", "boolean", "false", "Single-line ellipsis within constrained width."],
  [
    "lineClamp",
    "ResponsiveValue<1 | 2 | 3 | 4 | 5 | 6 | none>",
    "Unset",
    "Limit visible lines. Takes precedence over truncate; none resets clipping.",
  ],
  [
    "as",
    "ElementType",
    "div",
    "Set a heading tag for a title or a non-heading element for a metric.",
  ],
];
type Sample = {
  id: string;
  label: string;
  props: DisplayProps<ElementType>;
  content?: string;
  attrs: string;
};
function Examples({
  title,
  samples,
  description,
}: {
  title: string;
  samples: readonly Sample[];
  description?: string;
}) {
  return (
    <section>
      <Heading as="h2" size="lg" mb={2}>
        {title}
      </Heading>
      <Stack gap={3}>
        {description && (
          <Text color="muted" size="sm">
            {description}
          </Text>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: 12,
          }}
        >
          {samples.map(({ id, label, props, content }) => (
            <DemoCard key={id} label={label}>
              <Box
                minW={0}
                radius="xs"
                p={1}
                style={
                  props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined
                }
              >
                <Display
                  {...props}
                  data-display-sample={id}
                  style={{ overflowWrap: "anywhere", ...props.style }}
                >
                  {content ?? "Aa"}
                </Display>
              </Box>
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={samples
            .map(
              ({ attrs, content }) =>
                "<Display" + (attrs ? " " + attrs : "") + ">" + (content ?? "Aa") + "</Display>",
            )
            .join("\n")}
        />
      </Stack>
    </section>
  );
}

export function DisplayPage() {
  return (
    <Stack gap={8}>
      <LayoutPlayground
        name="Display"
        groups={GROUPS}
        defaults={DEFAULTS}
        labels={[]}
        description="Large expressive typography for heroes, promotions and metrics. Visual size is independent of semantics."
        renderPreview={({ content, ...props }) => (
          <Box
            w="full"
            minW={0}
            p={2}
            radius="xs"
            style={props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined}
          >
            <Display
              {...(props as DisplayProps)}
              style={{ overflowWrap: "anywhere" }}
              data-testid="display-playground-preview"
            >
              {String(content ?? "")}
            </Display>
          </Box>
        )}
        formatCode={(_attrs, _item, { content, ...props }) => {
          const attrs = jsxProps(props);
          return (
            'import { Display } from "@kreattix/react-ui";\n\n<Display' +
            (attrs ? " " + attrs : "") +
            ">{" +
            JSON.stringify(String(content ?? "")) +
            "}</Display>"
          );
        }}
      />
      <section>
        <Heading as="h2" size="lg" mb={2}>
          Use cases
        </Heading>
        <Stack gap={3}>
          <DemoCard
            label="Hero title"
            description="Choose the heading element based on document hierarchy, not font size."
          >
            <Box p={{ xs: 2, md: 4 }} bg="surface-subtle" radius="md">
              <Text size="sm" weight="semibold" color="primary-text" mb={2}>
                KREATTIX DESIGN SYSTEM
              </Text>
              <Display as="h1" size={{ xs: 1, md: 4 }} data-display-sample="hero">
                Design with purpose.
              </Display>
              <Text color="muted" mt={2}>
                Accessible, responsive components for your next product.
              </Text>
            </Box>
            <ExampleCode
              code={'<Display as="h1" size={{ xs: 1, md: 4 }}>Design with purpose.</Display>'}
            />
          </DemoCard>
          <DemoCard label="Metric" description="Prominent values do not need heading semantics.">
            <Box p={2} bg="surface-subtle" radius="md">
              <Text color="muted" size="sm">
                Monthly active users
              </Text>
              <Display size={3} data-display-sample="metric">
                24.8k
              </Display>
              <Text color="success-text" size="sm">
                +12% this month
              </Text>
            </Box>
            <ExampleCode code={"<Display size={3}>24.8k</Display>"} />
          </DemoCard>
        </Stack>
      </section>
      <Examples
        title="Sizes"
        description="Sizes 1–5 map internally to the shared 4xl–8xl tokens. The default is size 2 (48px); semantic heading levels are independent."
        samples={SIZES.map((size) => ({
          id: "size-" + size,
          label: String(size),
          attrs: "size={" + size + "}",
          props: { size },
        }))}
      />
      <Examples
        title="Weights"
        samples={WEIGHTS.map((weight) => ({
          id: "weight-" + weight,
          label: weight,
          attrs: 'weight="' + weight + '" size={1}',
          props: { weight, size: 1 },
        }))}
      />
      <Examples
        title="Alignment"
        samples={ALIGNS.map((align) => ({
          id: "align-" + align,
          label: align,
          attrs: 'align="' + align + '" size={1}',
          props: { align, size: 1 },
        }))}
      />
      <Examples
        title="Logical alignment (LTR and RTL)"
        samples={(["ltr", "rtl"] as const).flatMap((dir) =>
          (["start", "end"] as const).map((align) => ({
            id: dir + "-" + align,
            label: dir.toUpperCase() + " " + align,
            attrs: 'dir="' + dir + '" align="' + align + '" size={1}',
            props: { dir, align, size: 1 },
            content: dir === "rtl" ? "مرحبا" : "Hello",
          })),
        )}
      />
      <Examples
        title="Line height and letter spacing"
        samples={[
          ...HEIGHTS.map((lineHeight) => ({
            id: "height-" + lineHeight,
            label: lineHeight,
            attrs: 'lineHeight="' + lineHeight + '" size={1}',
            props: { lineHeight, size: 1 as const },
            content: "Two lines of text",
          })),
          ...SPACINGS.map((letterSpacing) => ({
            id: "spacing-" + letterSpacing,
            label: letterSpacing,
            attrs: 'letterSpacing="' + letterSpacing + '" size={1}',
            props: { letterSpacing, size: 1 as const },
            content: "Hello",
          })),
        ]}
      />
      <Examples
        title="Font family and transform"
        samples={[
          ...FAMILIES.map((family) => ({
            id: "family-" + family,
            label: family,
            attrs: 'family="' + family + '" size={1}',
            props: { family, size: 1 as const },
            content: "0123",
          })),
          ...TRANSFORMS.map((transform) => ({
            id: "transform-" + transform,
            label: transform,
            attrs: 'transform="' + transform + '" size={1}',
            props: { transform, size: 1 as const },
            content: "Make it",
          })),
        ]}
      />
      <Examples
        title="Decorations"
        samples={[
          { id: "italic", label: "Italic", attrs: "italic", props: { italic: true } },
          { id: "underline", label: "Underline", attrs: "underline", props: { underline: true } },
          {
            id: "strike",
            label: "Strikethrough",
            attrs: "strikethrough",
            props: { strikethrough: true },
          },
          {
            id: "combined",
            label: "Combined",
            attrs: "underline strikethrough",
            props: { underline: true, strikethrough: true },
          },
        ]}
      />
      <Examples
        title="Responsive typography"
        description="Adjust the visual style at breakpoints while preserving the same HTML element."
        samples={[
          {
            id: "responsive",
            label: "Responsive size and weight",
            attrs:
              'as="h2" size={{ xs: 1, md: 4 }} weight={{ xs: "medium", md: "extrabold" }} align={{ xs: "start", md: "center" }}',
            props: {
              as: "h2",
              size: { xs: 1, md: 4 },
              weight: { xs: "medium", md: "extrabold" },
              align: { xs: "start", md: "center" },
            },
            content: "Aa",
          },
          {
            id: "fallback",
            label: "Default before md",
            attrs: 'size={{ md: 3 }} weight={{ md: "regular" }}',
            props: { size: { md: 3 }, weight: { md: "regular" } },
          },
          {
            id: "responsive-overflow",
            label: "Ellipsis, then clamp, then none",
            attrs: 'size={1} truncate lineClamp={{ md: 2, xl: "none" }}',
            props: { size: 1, truncate: true, lineClamp: { md: 2, xl: "none" } },
            content: LONG,
          },
        ]}
      />
      <Examples
        title="Colors"
        description="Use readable color tokens or select your own appropriate background. No automatic color mixing."
        samples={COLORS.map((color) => ({
          id: "color-" + color,
          label: color,
          attrs: 'color="' + color + '"',
          props: { color },
        }))}
      />
      <Examples
        title="Truncate and line clamp"
        description="Visual clipping does not change the accessible text."
        samples={[
          {
            id: "truncate",
            label: "Single-line ellipsis",
            attrs: "size={1} truncate",
            props: { size: 1, truncate: true },
            content: LONG,
          },
          ...CLAMPS.map((lineClamp) => ({
            id: "clamp-" + lineClamp,
            label: String(lineClamp),
            attrs:
              "size={1} lineClamp=" + (lineClamp === "none" ? '"none"' : "{" + lineClamp + "}"),
            props: { size: 1 as const, lineClamp },
            content: LONG,
          })),
          {
            id: "precedence",
            label: "Line clamp wins",
            attrs: "size={1} truncate lineClamp={2}",
            props: { size: 1, truncate: true, lineClamp: 2 },
            content: LONG,
          },
        ]}
      />
      <DemoCard
        label="Nested typography"
        description="Text inside Display retains its own responsive size."
      >
        <Display size={{ xs: 1, md: 3 }} data-display-sample="nested-display">
          42{" "}
          <Text
            as="span"
            size={{ md: "sm" }}
            weight="normal"
            color="muted"
            data-display-sample="nested-text"
          >
            projects
          </Text>
        </Display>
      </DemoCard>
      <PropsTable
        title="Display Props"
        rows={PROPS}
        description="Display inherits Box props, including spacing, layout, color, style, ref, as and asChild. Responsive styles use xs/sm/md/lg/xl. Use Heading for normal section titles; use Display for large visual emphasis."
      />
    </Stack>
  );
}
