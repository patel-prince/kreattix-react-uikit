import { Box, Flex, type FlexItemOwnProps } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
import { ALIGNS } from "./FlexExampleTokens";

type Demo = {
  label: string;
  description: string;
  item: FlexItemOwnProps;
  attributes: string;
  container?: "shrink" | "alignment" | "basis" | "order";
};
const demos: Demo[] = [
  {
    label: "grow={0}",
    description: "Keeps its natural size",
    item: { grow: 0 },
    attributes: "grow={0}",
  },
  {
    label: "grow / grow={1}",
    description: "Uses the remaining main-axis space",
    item: { grow: true },
    attributes: "grow",
  },
  {
    label: "shrink={0}",
    description: "Does not shrink in a constrained row",
    item: { shrink: 0 },
    attributes: "shrink={0}",
    container: "shrink",
  },
  {
    label: "shrink / shrink={1}",
    description: "Can shrink to fit the row",
    item: { shrink: true },
    attributes: "shrink",
    container: "shrink",
  },
  {
    label: 'basis="auto"',
    description: "Starts at its natural size",
    item: { basis: "auto" },
    attributes: 'basis="auto"',
    container: "basis",
  },
  {
    label: "basis={0}",
    description: "Starts with zero basis; grow distributes remaining width",
    item: { basis: 0, grow: true },
    attributes: "basis={0} grow",
    container: "basis",
  },
  {
    label: 'basis="full"',
    description: "Starts at 100% width",
    item: { basis: "full", shrink: false },
    attributes: 'basis="full" shrink={false}',
    container: "basis",
  },
  ...(["auto", ...ALIGNS] as const).map((alignSelf) => ({
    label: `alignSelf="${alignSelf}"`,
    description: "Overrides the parent's cross-axis alignment",
    item: { alignSelf },
    attributes: `alignSelf="${alignSelf}"`,
    container: "alignment" as const,
  })),
  {
    label: "order={-1}",
    description: "Moves the item before its siblings visually",
    item: { order: -1 },
    attributes: "order={-1}",
    container: "order",
  },
  {
    label: "order={1}",
    description: "Moves the item after its siblings visually",
    item: { order: 1 },
    attributes: "order={1}",
    container: "order",
  },
];

function ItemSample({ demo }: { demo: Demo }) {
  const shrink = demo.container === "shrink";
  const align = demo.container === "alignment";
  return (
    <Flex
      gap={1}
      align={align ? "start" : undefined}
      wrap={demo.container === "basis" ? "wrap" : undefined}
      overflowX="auto"
      tabIndex={shrink ? 0 : undefined}
      role={shrink ? "region" : undefined}
      aria-label={shrink ? demo.label + " constrained flex items" : undefined}
      bg="surface-subtle"
      radius="xs"
      p={2}
      style={align ? { height: 100 } : shrink ? { width: 142, maxWidth: "100%" } : undefined}
    >
      <Flex.Item
        shrink={false}
        bg="body"
        border
        radius="xs"
        p={1}
        style={shrink ? { width: 65 } : undefined}
      >
        A
      </Flex.Item>
      <Flex.Item
        {...demo.item}
        bg="primary-subtle"
        border
        radius="xs"
        p={1}
        style={shrink ? { width: 100, minWidth: 0 } : undefined}
        data-item-sample={demo.label}
      >
        B
      </Flex.Item>
      <Flex.Item shrink={false} bg="body" border radius="xs" p={1}>
        C
      </Flex.Item>
    </Flex>
  );
}
function itemCode(demo: Demo) {
  const shrink = demo.container === "shrink";
  const alignment = demo.container === "alignment";
  return `<Flex gap={1}${alignment ? ' align="start" style={{ height: 100 }}' : shrink ? ' style={{ width: 142, maxWidth: "100%" }}' : ""}${demo.container === "basis" ? ' wrap="wrap"' : ""} overflowX="auto"${shrink ? ` tabIndex={0} role="region" aria-label={${JSON.stringify(demo.label + " constrained flex items")}}` : ""} bg="surface-subtle" radius="xs" p={2}>\n  <Flex.Item shrink={false} bg="body" border radius="xs" p={1}${shrink ? " style={{ width: 65 }}" : ""}>A</Flex.Item>\n  <Flex.Item ${demo.attributes} bg="primary-subtle" border radius="xs" p={1}${shrink ? " style={{ width: 100, minWidth: 0 }}" : ""}>B</Flex.Item>\n  <Flex.Item shrink={false} bg="body" border radius="xs" p={1}>C</Flex.Item>\n</Flex>`;
}

export function FlexItemExamples() {
  return (
    <section data-kx-flex-item="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Flex.Item</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Control individual items. Order changes visual order only; DOM reading and keyboard focus
        order remain unchanged. Boolean grow and shrink map to 1 or 0.
      </Box>
      <Flex direction="column" gap={4}>
        {[
          { title: "Grow and shrink", values: demos.slice(0, 4) },
          { title: "Basis", values: demos.slice(4, 7) },
          { title: "Align self", values: demos.slice(7, 13) },
          { title: "Order", values: demos.slice(13) },
        ].map(({ title, values }) => (
          <Flex key={title} direction="column" gap={2}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>{title}</h3>
            <div style={appearanceGrid}>
              {values.map((demo) => (
                <DemoCard key={demo.label} label={demo.label} description={demo.description}>
                  <ItemSample demo={demo} />
                </DemoCard>
              ))}
            </div>
            <ExampleCode code={values.map(itemCode).join("\n\n")} />
          </Flex>
        ))}
      </Flex>
    </section>
  );
}
