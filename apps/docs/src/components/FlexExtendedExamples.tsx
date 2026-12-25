import { Box, Flex, type FlexAlignContent, type FlexBasis } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

const CONTENT_VALUES: readonly FlexAlignContent[] = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
  "stretch",
];
const ITEMS = ["A", "B", "C", "D"];
const itemCode = ITEMS.map(
  (label) =>
    `  <Flex.Item shrink={false} bg="primary-subtle" border p={2} radius="xs" style={{width: 48}}>${label}</Flex.Item>`,
).join("\n");
function WrappedItems() {
  return (
    <>
      {ITEMS.map((label) => (
        <Flex.Item
          key={label}
          shrink={false}
          bg="primary-subtle"
          border
          p={2}
          radius="xs"
          style={{ width: 48 }}
        >
          {label}
        </Flex.Item>
      ))}
    </>
  );
}
export function FlexAlignContentExamples() {
  return (
    <section data-kx-flex-content="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Align content (alignContent)
      </h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Align multiple flex lines along the cross axis when wrapping is enabled. Single-line layouts
        use align instead.
      </Box>
      <div style={appearanceGrid}>
        {CONTENT_VALUES.map((alignContent) => (
          <DemoCard key={alignContent} label={`alignContent="${alignContent}"`}>
            <Flex
              wrap="wrap"
              alignContent={alignContent}
              gap={1}
              bg="surface-subtle"
              radius="xs"
              p={2}
              style={{ width: 128, maxWidth: "100%", height: 174 }}
              data-align-content={alignContent}
            >
              <WrappedItems />
            </Flex>
          </DemoCard>
        ))}
      </div>
      <ExampleCode
        code={CONTENT_VALUES.map(
          (value) =>
            `<Flex wrap="wrap" alignContent="${value}" gap={1} bg="surface-subtle" radius="xs" p={2} style={{ width: 128, maxWidth: "100%", height: 174 }}>\n` +
            itemCode +
            "\n</Flex>",
        ).join("\n\n")}
      />
    </section>
  );
}
const basisValues: readonly FlexBasis[] = [8, 100, "50%", "auto", "full", "xs"];
const basisCode = (value: FlexBasis) =>
  typeof value === "number" ? `basis={${value}}` : `basis="${value}"`;
export function FlexAdvancedItemExamples() {
  return (
    <section data-kx-flex-advanced-item="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Flexible item sizes and ratios
      </h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Grow and shrink accept non-negative numbers, including fractions. Basis uses the Box size
        scale (0?10, fixed 100?1000, xs?2xl), auto, full, or a percentage. Screen is intentionally
        excluded because the main axis may change.
      </Box>
      <Flex direction="column" gap={3}>
        <div style={appearanceGrid}>
          <DemoCard
            label="Grow ratios: 1 : 2"
            description="The second item gets twice the available free space."
          >
            <Flex gap={2} bg="surface-subtle" p={2} radius="xs">
              <Flex.Item
                basis={0}
                grow={1}
                bg="primary-subtle"
                p={2}
                radius="xs"
                data-testid="flex-grow-one"
              >
                1
              </Flex.Item>
              <Flex.Item
                basis={0}
                grow={2}
                bg="primary-subtle"
                p={2}
                radius="xs"
                data-testid="flex-grow-two"
              >
                2
              </Flex.Item>
            </Flex>
          </DemoCard>
          <DemoCard
            label="Shrink ratios: 1 : 3"
            description="The second item yields three times as much space with equal starting sizes."
          >
            <Flex
              gap={1}
              bg="surface-subtle"
              p={2}
              radius="xs"
              style={{ width: 150, maxWidth: "100%" }}
            >
              <Flex.Item
                basis={100}
                shrink={1}
                minW={0}
                bg="primary-subtle"
                p={1}
                radius="xs"
                data-testid="flex-shrink-one"
              >
                1
              </Flex.Item>
              <Flex.Item
                basis={100}
                shrink={3}
                minW={0}
                bg="primary-subtle"
                p={1}
                radius="xs"
                data-testid="flex-shrink-three"
              >
                3
              </Flex.Item>
            </Flex>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Flex gap={2} bg="surface-subtle" p={2} radius="xs">\n  <Flex.Item basis={0} grow={1} bg="primary-subtle" p={2} radius="xs">1</Flex.Item>\n  <Flex.Item basis={0} grow={2} bg="primary-subtle" p={2} radius="xs">2</Flex.Item>\n</Flex>\n\n<Flex gap={1} bg="surface-subtle" p={2} radius="xs" style={{ width: 150, maxWidth: "100%" }}>\n  <Flex.Item basis={100} shrink={1} minW={0} bg="primary-subtle" p={1} radius="xs">1</Flex.Item>\n  <Flex.Item basis={100} shrink={3} minW={0} bg="primary-subtle" p={1} radius="xs">3</Flex.Item>\n</Flex>'
          }
        />
        <div style={appearanceGrid}>
          {basisValues.map((value) => (
            <DemoCard key={String(value)} label={basisCode(value)}>
              <Flex
                bg="surface-subtle"
                p={1}
                radius="xs"
                overflowX="auto"
                tabIndex={0}
                role="region"
                aria-label={`Flex basis ${value} example`}
              >
                <Flex.Item
                  basis={value}
                  shrink={false}
                  bg="primary-subtle"
                  p={1}
                  radius="xs"
                  data-basis-value={String(value)}
                >
                  Item
                </Flex.Item>
              </Flex>
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={basisValues
            .map(
              (value) =>
                `<Flex bg="surface-subtle" p={1} radius="xs" overflowX="auto" tabIndex={0} role="region" aria-label="Flex basis ${value} example">\n  <Flex.Item ${basisCode(value)} shrink={false} bg="primary-subtle" p={1} radius="xs">Item</Flex.Item>\n</Flex>`,
            )
            .join("\n\n")}
        />
      </Flex>
    </section>
  );
}
export function FlexAdvancedResponsiveExamples() {
  return (
    <section data-kx-flex-advanced-responsive="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Responsive alignment, wrapping and axis gaps
      </h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Resize the viewport: all layout values can be changed at each breakpoint. Axis gaps override
        the matching axis of gap even when gap changes later.
      </Box>
      <div style={appearanceGrid}>
        <DemoCard
          label="Responsive container"
          description="xs: start, center, wrap; md: stretch, between, wrap-reverse with a zero row gap."
        >
          <Flex
            align={{ xs: "start", md: "stretch" }}
            justify={{ xs: "center", md: "between" }}
            alignContent={{ xs: "start", md: "end" }}
            wrap={{ xs: "wrap", md: "wrap-reverse" }}
            gap={{ xs: 2, md: 4, lg: 6 }}
            rowGap={{ sm: 1, md: 0 }}
            columnGap={{ md: 2 }}
            bg="surface-subtle"
            p={2}
            radius="xs"
            style={{ height: 140 }}
            data-testid="flex-responsive-all"
          >
            <WrappedItems />
          </Flex>
        </DemoCard>
        <DemoCard
          label="Responsive item"
          description="Changes grow, shrink, basis and alignSelf independently."
        >
          <Flex align="start" gap={1} bg="surface-subtle" p={2} radius="xs" style={{ height: 140 }}>
            <Flex.Item
              grow={{ xs: 0, md: 2 }}
              shrink={{ xs: 1, md: 3 }}
              basis={{ xs: 8, md: "50%" }}
              alignSelf={{ xs: "start", md: "end" }}
              bg="primary-subtle"
              p={1}
              radius="xs"
              data-testid="flex-responsive-item"
            >
              Item
            </Flex.Item>
          </Flex>
        </DemoCard>
      </div>
      <ExampleCode
        code={
          '<Flex align={{ xs: "start", md: "stretch" }} justify={{ xs: "center", md: "between" }} alignContent={{ xs: "start", md: "end" }} wrap={{ xs: "wrap", md: "wrap-reverse" }} gap={{ xs: 2, md: 4, lg: 6 }} rowGap={{ sm: 1, md: 0 }} columnGap={{ md: 2 }} bg="surface-subtle" p={2} radius="xs" style={{ height: 140 }}>\n' +
          itemCode +
          '\n</Flex>\n\n<Flex align="start" gap={1} bg="surface-subtle" p={2} radius="xs" style={{ height: 140 }}>\n  <Flex.Item grow={{ xs: 0, md: 2 }} shrink={{ xs: 1, md: 3 }} basis={{ xs: 8, md: "50%" }} alignSelf={{ xs: "start", md: "end" }} bg="primary-subtle" p={1} radius="xs">Item</Flex.Item>\n</Flex>'
        }
      />
    </section>
  );
}
