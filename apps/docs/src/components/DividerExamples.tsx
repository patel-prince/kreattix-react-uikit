import {
  Box,
  Divider,
  Flex,
  Stack,
  type DividerColor,
  type DividerLabelPosition,
  type DividerOrientation,
  type DividerVariant,
  type DividerProps,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
export const ORIENTATIONS: readonly DividerOrientation[] = ["horizontal", "vertical"];
export const VARIANTS: readonly DividerVariant[] = ["solid", "dashed", "dotted"];
export const COLORS: readonly DividerColor[] = [
  "default",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
];
export const LABEL_POSITIONS: readonly DividerLabelPosition[] = ["start", "center", "end"];
type Sample = { id: string; label: string; props: DividerProps; attrs: string };
function SampleCard({ sample }: { sample: Sample }) {
  return (
    <DemoCard label={sample.label}>
      <Flex
        align="center"
        justify="center"
        style={{ minHeight: 88 }}
        data-divider-frame={sample.id}
      >
        {sample.props.orientation === "vertical" ? (
          <Flex align="center" gap={3} style={{ height: 56 }} data-divider-vertical-row="">
            <Box>A</Box>
            <Divider {...sample.props} data-divider-sample={sample.id} />
            <Box>B</Box>
          </Flex>
        ) : (
          <Stack gap={2} w="full">
            <Box>Above</Box>
            <Divider {...sample.props} data-divider-sample={sample.id} />
            <Box>Below</Box>
          </Stack>
        )}
      </Flex>
    </DemoCard>
  );
}
function ExampleGroup({
  title,
  samples,
  description,
}: {
  title: string;
  samples: readonly Sample[];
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
          <SampleCard key={sample.id} sample={sample} />
        ))}
      </div>
      <ExampleCode
        code={samples
          .map((sample) => "<Divider" + (sample.attrs ? " " + sample.attrs : "") + " />")
          .join("\n")}
      />
    </Flex>
  );
}
export function DividerExamples() {
  return (
    <>
      <section data-kx-divider-orientation="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Orientation</h2>
        <ExampleGroup
          title="Horizontal and vertical"
          description="Horizontal separators fill the available width. Vertical separators stretch within a flex row without requiring a fixed height."
          samples={ORIENTATIONS.map((orientation) => ({
            id: orientation,
            label: orientation,
            props: { orientation },
            attrs: 'orientation="' + orientation + '"',
          }))}
        />
      </section>
      <section data-kx-divider-variants="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Line variants</h2>
        <ExampleGroup
          title="Solid, dashed and dotted"
          samples={VARIANTS.map((variant) => ({
            id: "variant-" + variant,
            label: variant,
            props: { variant },
            attrs: 'variant="' + variant + '"',
          }))}
        />
      </section>
      <section data-kx-divider-colors="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors</h2>
        <ExampleGroup
          title="Semantic colors"
          description="The selected color is used unchanged for the line and for a non-default label. Check foreground and background contrast whenever you customize colors."
          samples={COLORS.map((color) => ({
            id: "color-" + color,
            label: color,
            props: { color },
            attrs: 'color="' + color + '"',
          }))}
        />
      </section>
      <section data-kx-divider-labels="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Labels and positioning</h2>
        <ExampleGroup
          title="Start, center and end"
          samples={LABEL_POSITIONS.map((labelPosition) => ({
            id: "label-" + labelPosition,
            label: labelPosition,
            props: { label: "OR", labelPosition },
            attrs: 'label="OR" labelPosition="' + labelPosition + '"',
          }))}
        />
        <ExampleGroup
          title="React node and zero labels"
          samples={[
            {
              id: "node-label",
              label: "ReactNode",
              props: { label: <strong>Section</strong>, "aria-label": "Section" },
              attrs: 'label={<strong>Section</strong>} aria-label="Section"',
            },
            { id: "zero-label", label: "Numeric zero", props: { label: 0 }, attrs: "label={0}" },
            {
              id: "long-label",
              label: "Long label",
              props: { label: "A long section label that can wrap within a narrow container" },
              attrs: 'label="A long section label that can wrap within a narrow container"',
            },
          ]}
        />
      </section>
      <section data-kx-divider-composition="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Composition and spacing</h2>
        <div style={appearanceGrid}>
          <DemoCard label="Responsive spacing and width">
            <Divider my={{ xs: 2, md: 4 }} w={200} data-divider-sample="spacing" />
          </DemoCard>
          <DemoCard label="Native separator">
            <Divider as="hr" data-divider-sample="native" />
          </DemoCard>
          <DemoCard label="Decorative divider">
            <Divider aria-hidden="true" data-divider-sample="decorative" />
          </DemoCard>
          <DemoCard label="Slotted separator">
            <Divider asChild data-divider-sample="slot">
              <span />
            </Divider>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Divider my={{ xs: 2, md: 4 }} w={200} />\n<Divider as="hr" />\n<Divider aria-hidden="true" />\n<Divider asChild><span /></Divider>'
          }
        />
      </section>
    </>
  );
}
