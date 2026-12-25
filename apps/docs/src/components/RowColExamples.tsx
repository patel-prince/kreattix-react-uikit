import {
  Box,
  Row,
  Col,
  Flex,
  type RowProps,
  type ColProps,
  type FlexAlign,
  type FlexJustify,
  type FlexGapValue,
  type ColTrackCount,
  type ColSpan,
  type ColOffset,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const ROW_ALIGNS: readonly FlexAlign[] = ["start", "center", "end", "stretch", "baseline"];
export const ROW_JUSTIFIES: readonly FlexJustify[] = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
];
export const ROW_GUTTERS: readonly FlexGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];
export const COL_SPANS: readonly ColSpan[] = [
  ...Array.from({ length: 24 }, (_, i) => (i + 1) as ColTrackCount),
  "full",
];
export const COL_OFFSETS: readonly ColOffset[] = Array.from(
  { length: 24 },
  (_, i) => i as ColOffset,
);

type Tile = { label: string; props: ColProps; attrs: string };
type Sample = { id: string; label: string; props: RowProps; attrs: string; tiles: readonly Tile[] };
const tiles = (spans: readonly ColTrackCount[]): Tile[] =>
  spans.map((span) => ({ label: String(span), props: { span }, attrs: "span={" + span + "}" }));
const SIZES: readonly Sample[] = [
  {
    id: "default",
    label: "Default: 12 tracks",
    props: { gutter: 3 },
    attrs: "gutter={3}",
    tiles: tiles([4, 4, 4]),
  },
  {
    id: "twelve",
    label: "12 columns: 3 + 9",
    props: { columns: 12, gutter: 3 },
    attrs: "columns={12} gutter={3}",
    tiles: tiles([3, 9]),
  },
  {
    id: "twentyfour",
    label: "24 columns: 9 + 15",
    props: { columns: 24, gutter: 3 },
    attrs: "columns={24} gutter={3}",
    tiles: tiles([9, 15]),
  },
  {
    id: "wrap",
    label: "Automatic wrap: 8 + 8 + 4",
    props: { gutter: 3 },
    attrs: "gutter={3}",
    tiles: tiles([8, 8, 4]),
  },
  {
    id: "responsive",
    label: "12 tracks on mobile, 24 from md",
    props: { columns: { xs: 12, md: 24 }, gutter: { xs: 2, md: 4 } },
    attrs: "columns={{ xs: 12, md: 24 }} gutter={{ xs: 2, md: 4 }}",
    tiles: [
      { label: "A", props: { span: { xs: 12, md: 8 } }, attrs: "span={{ xs: 12, md: 8 }}" },
      { label: "B", props: { span: { xs: 12, md: 16 } }, attrs: "span={{ xs: 12, md: 16 }}" },
    ],
  },
];
const PLACEMENT: readonly Sample[] = [
  {
    id: "offset",
    label: "Offset 3, span 6",
    props: { gutter: 3 },
    attrs: "gutter={3}",
    tiles: [{ label: "Offset 3", props: { span: 6, offset: 3 }, attrs: "span={6} offset={3}" }],
  },
  {
    id: "order",
    label: "Visual order changes from md",
    props: { columns: 12, gutter: 2 },
    attrs: "columns={12} gutter={2}",
    tiles: [
      {
        label: "A",
        props: { span: 4, order: { xs: 0, md: 2 } },
        attrs: "span={4} order={{ xs: 0, md: 2 }}",
      },
      {
        label: "B",
        props: { span: 4, order: { xs: 0, md: -1 } },
        attrs: "span={4} order={{ xs: 0, md: -1 }}",
      },
      { label: "C", props: { span: 4 }, attrs: "span={4}" },
    ],
  },
  {
    id: "responsive-offset",
    label: "Offset only at md and above",
    props: { gutter: 2 },
    attrs: "gutter={2}",
    tiles: [
      {
        label: "A",
        props: { span: { xs: 12, md: 6 }, offset: { xs: 0, md: 3 } },
        attrs: "span={{ xs: 12, md: 6 }} offset={{ xs: 0, md: 3 }}",
      },
    ],
  },
  {
    id: "clamp",
    label: "Span 24 is safely capped inside a 12-column Row",
    props: { columns: 12, gutter: 4 },
    attrs: "columns={12} gutter={4}",
    tiles: [{ label: "Capped", props: { span: 24, offset: 23 }, attrs: "span={24} offset={23}" }],
  },
  {
    id: "full",
    label: "Full span follows the active column count",
    props: { columns: { xs: 12, md: 24 } },
    attrs: "columns={{ xs: 12, md: 24 }}",
    tiles: [{ label: "Full", props: { span: "full" }, attrs: 'span="full"' }],
  },
];
function TileView({ tile }: { tile: Tile }) {
  return (
    <Col
      {...tile.props}
      bg="primary-subtle"
      border
      radius="xs"
      p={2}
      style={{ overflowWrap: "anywhere" }}
      data-row-col={tile.label}
    >
      {tile.label}
    </Col>
  );
}
function SampleCard({ sample }: { sample: Sample }) {
  return (
    <DemoCard label={sample.label}>
      <Row bg="surface-subtle" {...sample.props} data-row-sample={sample.id}>
        {sample.tiles.map((tile, index) => (
          <TileView key={index} tile={tile} />
        ))}
      </Row>
    </DemoCard>
  );
}
function sampleCode(sample: Sample) {
  return (
    '<Row bg="surface-subtle"' +
    (sample.attrs ? " " + sample.attrs : "") +
    ">\n" +
    sample.tiles
      .map(
        (tile) =>
          "  <Col " +
          tile.attrs +
          ' bg="primary-subtle" border radius="xs" p={2} style={{ overflowWrap: "anywhere" }}>' +
          tile.label +
          "</Col>",
      )
      .join("\n") +
    "\n</Row>"
  );
}
function SampleGroup({
  title,
  samples,
  description,
  compact = false,
}: {
  title: string;
  samples: readonly Sample[];
  description?: string;
  compact?: boolean;
}) {
  return (
    <Flex direction="column" gap={3}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>{title}</h3>
      {description && (
        <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
          {description}
        </Box>
      )}
      <div style={compact ? appearanceGrid : { display: "grid", gap: 12 }}>
        {samples.map((sample) => (
          <SampleCard key={sample.id} sample={sample} />
        ))}
      </div>
      <ExampleCode code={samples.map(sampleCode).join("\n\n")} />
    </Flex>
  );
}
export function RowColExamples() {
  return (
    <>
      <section data-kx-row-sizes="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          12 and 24-column layouts
        </h2>
        <SampleGroup
          title="Column spans and responsive layouts"
          description="Row uses a wrapping flex layout with equal virtual tracks; Col spans include their share of gutters. Change the viewport to see the responsive example."
          samples={SIZES}
        />
      </section>
      <section data-kx-row-gutter="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Gutter</h2>
        <SampleGroup
          title="Spacing scale"
          samples={ROW_GUTTERS.map((gutter) => ({
            id: "gutter-" + gutter,
            label: "gutter={" + gutter + "}",
            props: { gutter },
            attrs: "gutter={" + gutter + "}",
            tiles: tiles([6, 6, 6, 6]),
          }))}
          compact
        />
      </section>
      <section data-kx-row-align="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Alignment</h2>
        <Flex direction="column" gap={5}>
          <SampleGroup
            title="Align"
            samples={ROW_ALIGNS.map((align) => ({
              id: "align-" + align,
              label: align,
              props: { align, gutter: 2, style: { minHeight: 86 } },
              attrs: 'align="' + align + '" gutter={2} style={{ minHeight: 86 }}',
              tiles: tiles([6, 6]),
            }))}
            compact
          />
          <SampleGroup
            title="Justify"
            samples={ROW_JUSTIFIES.map((justify) => ({
              id: "justify-" + justify,
              label: justify,
              props: { justify, gutter: 2 },
              attrs: 'justify="' + justify + '" gutter={2}',
              tiles: tiles([4, 4]),
            }))}
            compact
          />
          <SampleGroup
            title="Responsive alignment"
            samples={[
              {
                id: "responsive-align",
                label: "Alignment switches at md",
                props: {
                  align: { xs: "start", md: "center" },
                  justify: { xs: "start", md: "between" },
                  style: { minHeight: 86 },
                  gutter: 2,
                },
                attrs:
                  'align={{ xs: "start", md: "center" }} justify={{ xs: "start", md: "between" }} style={{ minHeight: 86 }} gutter={2}',
                tiles: tiles([4, 4]),
              },
            ]}
          />
        </Flex>
      </section>
      <section data-kx-row-placement="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Col span, offset and order
        </h2>
        <SampleGroup
          title="Placement"
          description="Spans and offsets are clamped to the active column count. Order only changes visual placement; preserve a meaningful reading and keyboard order in the DOM."
          samples={PLACEMENT}
        />
        <DemoCard label="Nested independent rows">
          <Row columns={24} gutter={4} data-row-sample="nested-outer">
            <Col span={24}>
              <Row gutter={2} data-row-sample="nested-inner">
                <Col span={6} bg="primary-subtle" border p={2}>
                  A
                </Col>
                <Col span={6} bg="primary-subtle" border p={2}>
                  B
                </Col>
              </Row>
            </Col>
          </Row>
        </DemoCard>
        <ExampleCode
          code={
            '<Row columns={24} gutter={4}>\n  <Col span={24}>\n    <Row gutter={2}>\n      <Col span={6} bg="primary-subtle" border p={2}>A</Col>\n      <Col span={6} bg="primary-subtle" border p={2}>B</Col>\n    </Row>\n  </Col>\n</Row>'
          }
        />
      </section>
    </>
  );
}
