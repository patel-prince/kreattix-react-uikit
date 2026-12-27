import type { ElementType } from "react";
import {
  Box,
  Text,
  Flex,
  type TextProps,
  type TextSize,
  type TextWeight,
  type TextAlign,
  type TextFamily,
  type TextTransform,
  type TextLineClamp,
  type TextLineHeight,
  type TextLetterSpacing,
  type BoxColor,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const SIZES: readonly TextSize[] = ["xs", "sm", "md", "lg", "xl"];
export const WEIGHTS: readonly TextWeight[] = ["normal", "medium", "semibold", "bold"];
export const ALIGNS: readonly TextAlign[] = ["left", "center", "right", "justify", "start", "end"];
export const FAMILIES: readonly TextFamily[] = ["sans", "mono"];
export const TRANSFORMS: readonly TextTransform[] = [
  "none",
  "uppercase",
  "lowercase",
  "capitalize",
];
export const CLAMPS: readonly TextLineClamp[] = [1, 2, 3, 4, 5, 6, "none"];
export const LINE_HEIGHTS: readonly TextLineHeight[] = ["tight", "normal", "relaxed"];
export const LETTER_SPACINGS: readonly TextLetterSpacing[] = ["tight", "normal", "wide"];
export const COLORS: readonly BoxColor[] = [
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
export const LONG_TEXT =
  "The quick brown fox jumps over the lazy dog. Build accessible, responsive interfaces with reusable components and a consistent design system. Good typography makes long content easier to read, even on smaller screens.";

type Sample = {
  id: string;
  label: string;
  attrs: string;
  props: TextProps<ElementType>;
  content?: string;
};
function ExampleGroup({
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
      <Flex direction="column" gap={3}>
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
          {samples.map((sample) => (
            <DemoCard key={sample.id} label={sample.label}>
              <Box
                minW={0}
                style={
                  sample.props.color === "inverse"
                    ? { backgroundColor: "var(--kx-text)" }
                    : undefined
                }
                radius="xs"
                p={1}
              >
                <Text {...sample.props} data-text-sample={sample.id}>
                  {sample.content ?? "Readable typography"}
                </Text>
              </Box>
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={samples
            .map(
              (sample) =>
                "<Text" +
                (sample.attrs ? " " + sample.attrs : "") +
                ">" +
                (sample.content ?? "Readable typography") +
                "</Text>",
            )
            .join("\n")}
        />
      </Flex>
    </section>
  );
}

export function TextExamples() {
  return (
    <>
      <ExampleGroup
        title="Size"
        samples={SIZES.map((size) => ({
          id: "size-" + size,
          label: size,
          attrs: 'size="' + size + '"',
          props: { size },
        }))}
      />
      <ExampleGroup
        title="Weight"
        samples={WEIGHTS.map((weight) => ({
          id: "weight-" + weight,
          label: weight,
          attrs: 'weight="' + weight + '"',
          props: { weight },
        }))}
      />
      <ExampleGroup
        title="Alignment"
        samples={ALIGNS.map((align) => ({
          id: "align-" + align,
          label: align,
          attrs: 'align="' + align + '"',
          props: { align },
          content: "Good typography makes content clear and easy to read.",
        }))}
      />
      <ExampleGroup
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
            content: "Readable Typography",
          })),
        ]}
      />
      <ExampleGroup
        title="Line height"
        samples={LINE_HEIGHTS.map((lineHeight) => ({
          id: "lineHeight-" + lineHeight,
          label: lineHeight,
          attrs: 'lineHeight="' + lineHeight + '"',
          props: { lineHeight },
          content: LONG_TEXT,
        }))}
      />
      <ExampleGroup
        title="Letter spacing"
        samples={LETTER_SPACINGS.map((letterSpacing) => ({
          id: "letterSpacing-" + letterSpacing,
          label: letterSpacing,
          attrs: 'letterSpacing="' + letterSpacing + '"',
          props: { letterSpacing },
        }))}
      />
      <ExampleGroup
        title="Logical alignment (LTR and RTL)"
        columns={2}
        description="Start and end respond to the writing direction; left and right remain physical."
        samples={[
          {
            id: "ltr-start",
            label: "LTR start",
            attrs: 'dir="ltr" align="start"',
            props: { dir: "ltr", align: "start" },
            content: "LTR text",
          },
          {
            id: "ltr-end",
            label: "LTR end",
            attrs: 'dir="ltr" align="end"',
            props: { dir: "ltr", align: "end" },
            content: "LTR text",
          },
          {
            id: "rtl-start",
            label: "RTL start",
            attrs: 'dir="rtl" align="start"',
            props: { dir: "rtl", align: "start" },
            content: "RTL text",
          },
          {
            id: "rtl-end",
            label: "RTL end",
            attrs: 'dir="rtl" align="end"',
            props: { dir: "rtl", align: "end" },
            content: "RTL text",
          },
        ]}
      />
      <ExampleGroup
        title="Responsive typography"
        description="Mobile-first values carry forward until explicitly overridden at another breakpoint. Resize the viewport to see these examples change."
        samples={[
          {
            id: "responsive-size",
            label: "Size, weight and alignment",
            attrs:
              'size={{ xs: "sm", md: "xl" }} weight={{ xs: "normal", md: "bold" }} align={{ xs: "start", md: "center" }}',
            props: {
              size: { xs: "sm", md: "xl" },
              weight: { xs: "normal", md: "bold" },
              align: { xs: "start", md: "center" },
            },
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
            content: LONG_TEXT,
          },
          {
            id: "responsive-clamp",
            label: "2 lines / 4 lines / no clamp",
            attrs: 'lineClamp={{ xs: 2, md: 4, xl: "none" }}',
            props: { lineClamp: { xs: 2, md: 4, xl: "none" } },
            content: LONG_TEXT,
          },
          {
            id: "responsive-truncate",
            label: "Truncate until md",
            attrs: 'truncate lineClamp={{ md: 3, xl: "none" }}',
            props: { truncate: true, lineClamp: { md: 3, xl: "none" } },
            content: LONG_TEXT,
          },
        ]}
      />
      <ExampleGroup
        title="Decoration"
        samples={[
          { id: "italic", label: "Italic", attrs: "italic", props: { italic: true } },
          { id: "underline", label: "Underline", attrs: "underline", props: { underline: true } },
          {
            id: "strikethrough",
            label: "Strikethrough",
            attrs: "strikethrough",
            props: { strikethrough: true },
          },
          {
            id: "combined",
            label: "Underline + strikethrough",
            attrs: "underline strikethrough",
            props: { underline: true, strikethrough: true },
          },
        ]}
      />
      <ExampleGroup
        title="Truncate and line clamp"
        description="Use a constrained width for ellipsis. When both props are supplied, lineClamp wins."
        samples={[
          {
            id: "truncate",
            label: "Single-line ellipsis",
            attrs: "truncate",
            props: { truncate: true },
            content: LONG_TEXT,
          },
          ...CLAMPS.map((lineClamp) => ({
            id: "clamp-" + lineClamp,
            label: lineClamp === "none" ? "No clamp" : lineClamp + " line(s)",
            attrs: lineClamp === "none" ? 'lineClamp="none"' : "lineClamp={" + lineClamp + "}",
            props: { lineClamp },
            content: LONG_TEXT,
          })),
          {
            id: "clamp-precedence",
            label: "Line clamp takes precedence",
            attrs: "truncate lineClamp={2}",
            props: { truncate: true, lineClamp: 2 },
            content: LONG_TEXT,
          },
        ]}
      />
      <ExampleGroup
        title="Colors"
        description="Colors use the same Box tokens. Exact custom colors are not mixed; use an appropriate background and check readability."
        samples={COLORS.map((color) => ({
          id: "color-" + color,
          label: color,
          attrs: 'color="' + color + '"',
          props: { color },
        }))}
      />
      <ExampleGroup
        title="Semantic elements"
        samples={[
          { id: "paragraph", label: "Paragraph (default)", attrs: "", props: {} },
          { id: "span", label: "Span", attrs: 'as="span"', props: { as: "span" } },
          { id: "strong", label: "Strong", attrs: 'as="strong"', props: { as: "strong" } },
        ]}
      />
    </>
  );
}
