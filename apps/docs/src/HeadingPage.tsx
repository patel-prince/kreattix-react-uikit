import type { ElementType } from "react";
import {
  Box,
  Heading,
  Text,
  Stack,
  type BoxColor,
  type HeadingAlign,
  type HeadingLevel,
  type HeadingLineClamp,
  type HeadingProps,
  type HeadingSize,
  type HeadingWeight,
  type HeadingFamily,
  type HeadingTransform,
  type HeadingLineHeight,
  type HeadingLetterSpacing,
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

const LEVELS: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];
const SIZES: readonly HeadingSize[] = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];
const WEIGHTS: readonly HeadingWeight[] = [
  "thin",
  "regular",
  "medium",
  "semibold",
  "bold",
  "extrabold",
];
const ALIGNS: readonly HeadingAlign[] = ["left", "center", "right", "start", "end"];
const CLAMPS: readonly HeadingLineClamp[] = [1, 2, 3, 4, 5, 6, "none"];
const LINE_HEIGHTS: readonly HeadingLineHeight[] = ["tight", "normal", "relaxed"];
const LETTER_SPACINGS: readonly HeadingLetterSpacing[] = ["tight", "normal", "wide"];
const FAMILIES: readonly HeadingFamily[] = ["sans", "mono"];
const TRANSFORMS: readonly HeadingTransform[] = ["none", "uppercase", "lowercase", "capitalize"];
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
const LONG =
  "Build accessible and responsive interfaces with a consistent design system and reusable components.";
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Typography",
    fields: [
      { key: "content", text: true, responsive: false },
      { key: "level", options: LEVELS, responsive: false },
      { key: "size", options: SIZES },
      { key: "weight", options: WEIGHTS },
      { key: "align", options: ALIGNS },
      { key: "family", options: FAMILIES },
      { key: "transform", options: TRANSFORMS },
      { key: "lineHeight", options: LINE_HEIGHTS },
      { key: "letterSpacing", options: LETTER_SPACINGS },
    ],
  },
  { label: "Appearance", fields: [{ key: "color", options: COLORS, responsive: false }] },
  {
    label: "Overflow",
    fields: [
      { key: "truncate", options: [true, false], responsive: false },
      { key: "lineClamp", options: CLAMPS },
      { key: "as", options: ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span"], responsive: false },
    ],
  },
];
const DEFAULTS: PlaygroundState = { content: "Enterprise React UI Kit" };
const PROPS: readonly PropRow[] = [
  ["level", "1 | 2 | 3 | 4 | 5 | 6", "2", "Semantic heading level and default visual size."],
  [
    "size",
    "ResponsiveValue<xs | sm | md | lg | xl | 2xl | 3xl | 4xl>",
    "Mapped from level",
    "Override visual size independently of semantic level.",
  ],
  [
    "weight",
    "ResponsiveValue<thin | regular | medium | semibold | bold | extrabold>",
    "semibold",
    "Font weight.",
  ],
  [
    "align",
    "ResponsiveValue<left | center | right | start | end>",
    "Inherit",
    "Logical start/end adapt to writing direction.",
  ],
  [
    "lineHeight",
    "ResponsiveValue<tight | normal | relaxed>",
    "tight (1.25)",
    "Unitless line height (1.25, 1.5 or 1.75).",
  ],
  [
    "letterSpacing",
    "ResponsiveValue<tight | normal | wide>",
    "-0.015em",
    "Set letter spacing (-0.025em, 0em or 0.05em); unset preserves the heading default.",
  ],
  ["family", "ResponsiveValue<sans | mono>", "Inherit", "Theme font family."],
  [
    "transform",
    "ResponsiveValue<uppercase | lowercase | capitalize | none>",
    "Inherit",
    "Visual text transformation without changing content.",
  ],
  ["truncate", "boolean", "false", "Single-line ellipsis within a constrained width."],
  [
    "lineClamp",
    "ResponsiveValue<1 | 2 | 3 | 4 | 5 | 6 | none>",
    "Unset",
    "Limit visible lines; takes precedence over truncate. none resets clipping.",
  ],
  [
    "as",
    "ElementType",
    "h${level}",
    "Override the rendered semantic element independently of level.",
  ],
  [
    "color",
    "BoxColor (responsive)",
    "Inherit",
    "Uses shared Box color tokens; choose a readable foreground and background.",
  ],
];
type Sample = {
  id: string;
  label: string;
  attrs: string;
  props: HeadingProps<ElementType>;
  content?: string;
};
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
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            {description}
          </Box>
        )}
        <div
          style={
            columns
              ? {
                  ...appearanceGrid,
                  gridTemplateColumns: "repeat(" + columns + ", minmax(0, 1fr))",
                }
              : appearanceGrid
          }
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
                <Heading {...props} data-heading-sample={id}>
                  {content ?? "Heading preview"}
                </Heading>
              </Box>
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={samples
            .map(
              ({ attrs, content }) =>
                "<Heading" +
                (attrs ? " " + attrs : "") +
                ">" +
                (content ?? "Heading preview") +
                "</Heading>",
            )
            .join("\n")}
        />
      </Stack>
    </section>
  );
}

function HeadingPlayground() {
  return (
    <LayoutPlayground
      name="Heading"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Try semantic levels, visual typography, appearance and overflow. Copy the exact JSX."
      renderPreview={({ content, ...props }) => (
        <Box
          w="full"
          minW={0}
          radius="xs"
          p={2}
          style={props.color === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined}
        >
          <Heading {...(props as HeadingProps)} data-testid="heading-playground-preview">
            {String(content ?? "")}
          </Heading>
        </Box>
      )}
      formatCode={(_attrs, _item, { content, ...props }) => {
        const attrs = jsxProps(props);
        return (
          'import { Heading } from "@kreattix/react-ui";\n\n<Heading' +
          (attrs ? " " + attrs : "") +
          ">{" +
          JSON.stringify(String(content ?? "")) +
          "}</Heading>"
        );
      }}
    />
  );
}
export function HeadingPage() {
  return (
    <Stack gap={8}>
      <HeadingPlayground />
      <Examples
        title="Levels"
        description="Choose levels for document structure; use size to change visual emphasis independently."
        samples={LEVELS.map((level) => ({
          id: "level-" + level,
          label: "h" + level,
          attrs: "level={" + level + "}",
          props: { level },
          content: "Heading " + level,
        }))}
      />
      <Examples
        title="Sizes"
        samples={SIZES.map((size) => ({
          id: "size-" + size,
          label: size,
          attrs: 'size="' + size + '"',
          props: { size },
          content: "Heading",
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
          attrs: 'align="' + align + '"',
          props: { align },
        }))}
      />
      <Examples
        title="Logical alignment (LTR and RTL)"
        columns={2}
        description="Start/end follow writing direction, while left/right remain physical."
        samples={[
          {
            id: "ltr-start",
            label: "LTR start",
            attrs: 'dir="ltr" align="start"',
            props: { dir: "ltr", align: "start" },
          },
          {
            id: "ltr-end",
            label: "LTR end",
            attrs: 'dir="ltr" align="end"',
            props: { dir: "ltr", align: "end" },
          },
          {
            id: "rtl-start",
            label: "RTL start",
            attrs: 'dir="rtl" align="start"',
            props: { dir: "rtl", align: "start" },
          },
          {
            id: "rtl-end",
            label: "RTL end",
            attrs: 'dir="rtl" align="end"',
            props: { dir: "rtl", align: "end" },
          },
        ]}
      />
      <Examples
        title="Line height"
        samples={LINE_HEIGHTS.map((lineHeight) => ({
          id: "lineHeight-" + lineHeight,
          label: lineHeight,
          attrs: 'lineHeight="' + lineHeight + '"',
          props: { lineHeight },
          content: LONG,
        }))}
      />
      <Examples
        title="Letter spacing"
        samples={LETTER_SPACINGS.map((letterSpacing) => ({
          id: "letterSpacing-" + letterSpacing,
          label: letterSpacing,
          attrs: 'letterSpacing="' + letterSpacing + '"',
          props: { letterSpacing },
        }))}
      />
      <Examples
        title="Font family and transform"
        samples={[
          ...FAMILIES.map((family) => ({
            id: "family-" + family,
            label: family,
            attrs: 'family="' + family + '"',
            props: { family },
          })),
          ...TRANSFORMS.map((transform) => ({
            id: "transform-" + transform,
            label: transform,
            attrs: 'transform="' + transform + '"',
            props: { transform },
            content: "Heading Typography",
          })),
        ]}
      />
      <Examples
        title="Responsive typography"
        description="Visual typography changes at breakpoints; semantic heading level remains fixed."
        samples={[
          {
            id: "responsive-size",
            label: "Size, weight and alignment",
            attrs:
              'level={3} size={{ xs: "sm", md: "4xl" }} weight={{ xs: "regular", md: "bold" }} align={{ xs: "start", md: "center" }}',
            props: {
              level: 3,
              size: { xs: "sm", md: "4xl" },
              weight: { xs: "regular", md: "bold" },
              align: { xs: "start", md: "center" },
            },
          },
          {
            id: "responsive-default",
            label: "Level defaults until md",
            attrs: 'level={1} size={{ md: "4xl" }} weight={{ md: "bold" }}',
            props: { level: 1, size: { md: "4xl" }, weight: { md: "bold" } },
          },
          {
            id: "responsive-spacing",
            label: "Line height and letter spacing",
            attrs:
              'lineHeight={{ xs: "tight", md: "relaxed" }} letterSpacing={{ xs: "tight", md: "wide" }}',
            props: {
              lineHeight: { xs: "tight", md: "relaxed" },
              letterSpacing: { xs: "tight", md: "wide" },
            },
            content: LONG,
          },
          {
            id: "responsive-family",
            label: "Font family and transform",
            attrs:
              'family={{ xs: "sans", md: "mono" }} transform={{ xs: "none", md: "uppercase" }}',
            props: {
              family: { xs: "sans", md: "mono" },
              transform: { xs: "none", md: "uppercase" },
            },
          },
          {
            id: "responsive-clamp",
            label: "Two lines, then four, then none",
            attrs: 'lineClamp={{ xs: 2, md: 4, xl: "none" }}',
            props: { lineClamp: { xs: 2, md: 4, xl: "none" } },
            content: LONG,
          },
          {
            id: "responsive-truncate",
            label: "Truncate until md",
            attrs: 'truncate lineClamp={{ md: 3, xl: "none" }}',
            props: { truncate: true, lineClamp: { md: 3, xl: "none" } },
            content: LONG,
          },
        ]}
      />
      <Examples
        title="Colors"
        description="Colors use the Box tokens. Custom colors are not mixed; choose the background and check contrast."
        samples={COLORS.map((color) => ({
          id: "color-" + color,
          label: color,
          attrs: 'color="' + color + '"',
          props: { color },
        }))}
      />
      <Examples
        title="Truncate and line clamp"
        description="Constrain the heading width to see ellipsis. lineClamp overrides truncate when both are specified."
        samples={[
          {
            id: "truncate",
            label: "Single-line ellipsis",
            attrs: "truncate",
            props: { truncate: true },
            content: LONG,
          },
          ...CLAMPS.map((lineClamp) => ({
            id: "clamp-" + lineClamp,
            label: lineClamp === "none" ? "No clamp" : lineClamp + " line(s)",
            attrs: lineClamp === "none" ? 'lineClamp="none"' : "lineClamp={" + lineClamp + "}",
            props: { lineClamp },
            content: LONG,
          })),
          {
            id: "precedence",
            label: "Line clamp wins",
            attrs: "truncate lineClamp={2}",
            props: { truncate: true, lineClamp: 2 },
            content: LONG,
          },
        ]}
      />
      <Examples
        title="Semantic elements"
        samples={[
          {
            id: "semantic-size",
            label: "h3 styled as 4xl",
            attrs: 'level={3} size="4xl"',
            props: { level: 3, size: "4xl" },
          },
          {
            id: "semantic-as",
            label: "Override element",
            attrs: 'level={2} as="h4"',
            props: { level: 2, as: "h4" },
          },
          {
            id: "span",
            label: "Span with ellipsis",
            attrs: 'as="span" truncate',
            props: { as: "span", truncate: true },
            content: LONG,
          },
        ]}
      />
      <DemoCard
        label="Nested typography"
        description="An inline Text inside a Heading can retain its own responsive size."
      >
        <Heading level={3} size={{ xs: "lg", md: "4xl" }} data-heading-sample="nested-heading">
          Main title{" "}
          <Text
            as="span"
            size={{ md: "sm" }}
            weight="normal"
            color="muted"
            data-heading-sample="nested-text"
          >
            Supporting text
          </Text>
        </Heading>
      </DemoCard>
      <PropsTable
        title="Heading Props"
        rows={PROPS}
        description="Heading inherits Box props, including spacing, sizing, style, as and asChild. Responsive props accept a scalar or xs/sm/md/lg/xl map. Semantic levels remain static and should follow your document hierarchy. Truncation is visual only."
      />
    </Stack>
  );
}
