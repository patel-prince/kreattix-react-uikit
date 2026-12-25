import {
  Box,
  Divider,
  Flex,
  Stack,
  type StackProps,
  type StackDirection,
  type FlexAlign,
  type FlexJustify,
  type FlexWrap,
  type FlexGapValue,
  type FlexAlignContent,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const DIRECTIONS: readonly StackDirection[] = ["vertical", "horizontal"];
export const ALIGNS: readonly FlexAlign[] = ["start", "center", "end", "stretch", "baseline"];
export const JUSTIFIES: readonly FlexJustify[] = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
];
export const WRAPS: readonly FlexWrap[] = ["nowrap", "wrap", "wrap-reverse"];
export const GAPS: readonly FlexGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];
export const CONTENT_ALIGNS: readonly FlexAlignContent[] = [...JUSTIFIES, "stretch"];

function items(count = 3, narrow = false, twoPerRow = false) {
  return Array.from({ length: count }, (_, i) => (
    <Box
      key={i}
      bg="primary-subtle"
      border
      radius="xs"
      p={2}
      style={
        twoPerRow
          ? { flex: "0 0 40%", minWidth: 0, boxSizing: "border-box" }
          : { minWidth: narrow ? 80 : undefined }
      }
    >
      {String.fromCharCode(65 + i)}
    </Box>
  ));
}
function itemsCode(count = 3, narrow = false, twoPerRow = false) {
  return Array.from(
    { length: count },
    (_, i) =>
      '  <Box bg="primary-subtle" border radius="xs" p={2}' +
      (twoPerRow
        ? ' style={{ flex: "0 0 40%", minWidth: 0, boxSizing: "border-box" }}'
        : narrow
          ? " style={{ minWidth: 80 }}"
          : "") +
      ">" +
      String.fromCharCode(65 + i) +
      "</Box>",
  ).join("\n");
}
type SampleProps = {
  label: string;
  attrs: string;
  props: StackProps;
  id?: string;
  count?: number;
  narrow?: boolean;
  twoPerRow?: boolean;
};
function Sample({ label, props, id, count = 3, narrow = false, twoPerRow = false }: SampleProps) {
  return (
    <DemoCard label={label}>
      <Stack bg="surface-subtle" p={2} radius="xs" {...props} data-stack-sample={id}>
        {items(count, narrow, twoPerRow)}
      </Stack>
    </DemoCard>
  );
}
function ExampleGroup({
  title,
  samples,
  description,
}: {
  title: string;
  samples: readonly SampleProps[];
  description?: string;
}) {
  return (
    <Flex direction="column" gap={3}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>{title}</h3>
      {description && (
        <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
          {description}
        </Box>
      )}
      <div style={appearanceGrid}>
        {samples.map((sample) => (
          <Sample key={sample.label} {...sample} />
        ))}
      </div>
      <ExampleCode
        code={samples
          .map(
            (sample) =>
              '<Stack bg="surface-subtle" p={2} radius="xs" ' +
              sample.attrs +
              ">\n" +
              itemsCode(sample.count, sample.narrow, sample.twoPerRow) +
              "\n</Stack>",
          )
          .join("\n\n")}
      />
    </Flex>
  );
}
export function StackExamples() {
  return (
    <>
      <section data-kx-stack-direction="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Direction and inline</h2>
        <Flex direction="column" gap={5}>
          <ExampleGroup
            title="Direction"
            samples={DIRECTIONS.map((direction) => ({
              label: direction,
              attrs: 'direction="' + direction + '"',
              props: { direction },
              id: "direction-" + direction,
            }))}
          />
          <ExampleGroup
            title="Inline"
            samples={[false, true].map((inline) => ({
              label: String(inline),
              attrs: 'direction="horizontal" inline={' + inline + "}",
              props: { direction: "horizontal", inline },
              id: "inline-" + inline,
            }))}
          />
          <ExampleGroup
            title="Responsive direction"
            description="Stack defaults to vertical and can change direction at any breakpoint."
            samples={[
              {
                label: "Vertical to horizontal at md",
                attrs: 'direction={{ xs: "vertical", md: "horizontal" }}',
                props: { direction: { xs: "vertical", md: "horizontal" } },
                id: "responsive-direction",
              },
              {
                label: "Horizontal at lg; vertical by default",
                attrs: 'direction={{ lg: "horizontal" }}',
                props: { direction: { lg: "horizontal" } },
                id: "responsive-default",
              },
            ]}
          />
        </Flex>
      </section>
      <section data-kx-stack-gaps="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Gap</h2>
        <ExampleGroup
          title="Spacing scale"
          samples={GAPS.map((gap) => ({
            label: "gap={" + gap + "}",
            attrs: 'direction="horizontal" gap={' + gap + "}",
            props: { direction: "horizontal", gap },
            id: "gap-" + gap,
          }))}
        />
        <ExampleGroup
          title="Responsive gap"
          samples={[
            {
              label: "gap 0 / 4 / 8",
              attrs: 'direction="horizontal" gap={{ xs: 0, md: 4, xl: 8 }}',
              props: { direction: "horizontal", gap: { xs: 0, md: 4, xl: 8 } },
              id: "responsive-gap",
            },
          ]}
        />
      </section>
      <section data-kx-stack-alignment="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Alignment and wrapping</h2>
        <Flex direction="column" gap={5}>
          <ExampleGroup
            title="Align"
            samples={ALIGNS.map((value) => ({
              label: value,
              attrs: 'direction="horizontal" align="' + value + '" style={{ height: 86 }}',
              props: { direction: "horizontal", align: value, style: { height: 86 } },
              id: "align-" + value,
            }))}
          />
          <ExampleGroup
            title="Justify"
            samples={JUSTIFIES.map((value) => ({
              label: value,
              attrs: 'direction="horizontal" justify="' + value + '"',
              props: { direction: "horizontal", justify: value },
              id: "justify-" + value,
            }))}
          />
          <ExampleGroup
            title="Wrap"
            description="A narrow preview shows the difference between nowrap, wrap and wrap-reverse."
            samples={WRAPS.map((value) => ({
              label: value,
              attrs:
                'direction="horizontal" wrap="' +
                value +
                '" style={{ width: 190, maxWidth: "100%", overflowX: "auto" }} role="region" tabIndex={0} aria-label="Stack ' +
                value +
                '"',
              props: {
                direction: "horizontal",
                wrap: value,
                style: { width: 190, maxWidth: "100%", overflowX: "auto" },
                role: "region",
                tabIndex: 0,
                "aria-label": "Stack " + value,
              } as StackProps,
              id: "wrap-" + value,
              count: 5,
              narrow: true,
            }))}
          />
          <ExampleGroup
            title="Align content (inherited Flex prop)"
            description="Two wrapped lines share spare vertical space within each card."
            samples={CONTENT_ALIGNS.map((value) => ({
              label: value,
              attrs:
                'direction="horizontal" wrap="wrap" gap={2} alignContent="' +
                value +
                '" style={{ width: 190, maxWidth: "100%", height: 164 }}',
              props: {
                direction: "horizontal",
                wrap: "wrap",
                alignContent: value,
                style: { width: 190, maxWidth: "100%", height: 164 },
              },
              id: "content-" + value,
              count: 4,
              twoPerRow: true,
            }))}
          />
          <ExampleGroup
            title="Responsive alignment and wrap"
            samples={[
              {
                label: "Responsive layout",
                attrs:
                  'direction="horizontal" align={{ xs: "start", md: "center" }} justify={{ xs: "start", lg: "between" }} wrap={{ xs: "wrap", md: "nowrap" }}',
                props: {
                  direction: "horizontal",
                  align: { xs: "start", md: "center" },
                  justify: { xs: "start", lg: "between" },
                  wrap: { xs: "wrap", md: "nowrap" },
                },
                id: "responsive-align",
              },
            ]}
          />
        </Flex>
      </section>
      <section data-kx-stack-dividers="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Divider</h2>
        <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
          Pass any React node. Stack inserts it between direct children, never before the first or
          after the last. Choose Divider orientation to match the Stack direction.
        </Box>
        <div style={appearanceGrid}>
          <DemoCard label="Custom separator">
            <Stack
              direction="horizontal"
              divider={
                <Box as="span" aria-hidden="true" color="muted">
                  |
                </Box>
              }
              align="center"
              data-stack-divider="text"
            >
              {items()}
            </Stack>
          </DemoCard>
          <DemoCard label="Horizontal line divider">
            <Stack divider={<Divider />} data-stack-divider="horizontal">
              {items()}
            </Stack>
          </DemoCard>
          <DemoCard label="Vertical line divider">
            <Stack
              direction="horizontal"
              align="center"
              divider={<Divider orientation="vertical" style={{ height: 28 }} />}
              data-stack-divider="vertical"
            >
              {items()}
            </Stack>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Stack direction="horizontal" divider={<Box as="span" aria-hidden="true" color="muted">|</Box>} align="center">\n' +
            itemsCode() +
            "\n</Stack>\n\n<Stack divider={<Divider />}>\n" +
            itemsCode() +
            '\n</Stack>\n\n<Stack direction="horizontal" align="center" divider={<Divider orientation="vertical" style={{ height: 28 }} />}>\n' +
            itemsCode() +
            "\n</Stack>"
          }
        />
      </section>
    </>
  );
}
