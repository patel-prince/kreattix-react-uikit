import { Box, Flex } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
import { WRAPS, GAPS } from "./FlexExampleTokens";

const letters = ["A", "B", "C", "D", "E"];
const childCode = (values: string[]) =>
  values
    .map(
      (label) =>
        `  <Flex.Item shrink={false} bg="primary-subtle" border radius="xs" p={2}>${label}</Flex.Item>`,
    )
    .join("\n");
function Items({ count = 5 }: { count?: number }) {
  return (
    <>
      {letters.slice(0, count).map((label) => (
        <Flex.Item key={label} shrink={false} bg="primary-subtle" border radius="xs" p={2}>
          {label}
        </Flex.Item>
      ))}
    </>
  );
}

export function FlexGapExamples() {
  return (
    <section data-kx-flex-gap="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Wrap and gap</h2>
      <Flex direction="column" gap={5}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Wrap (wrap) - 3 values</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Constraining the width shows when items wrap and in which direction new lines appear.
          </Box>
          <div style={appearanceGrid}>
            {WRAPS.map((wrap) => (
              <DemoCard key={wrap} label={`wrap="${wrap}"`}>
                <Flex
                  wrap={wrap}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  overflowX="auto"
                  tabIndex={wrap === "nowrap" ? 0 : undefined}
                  role={wrap === "nowrap" ? "region" : undefined}
                  aria-label={wrap === "nowrap" ? "Non-wrapping items" : undefined}
                  style={{ width: 142, maxWidth: "100%", minHeight: 110 }}
                  data-wrap-sample={wrap}
                >
                  <Items />
                </Flex>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={WRAPS.map(
              (wrap) =>
                `<Flex wrap="${wrap}" gap={1} bg="surface-subtle" p={2} radius="xs" overflowX="auto"${wrap === "nowrap" ? ' tabIndex={0} role="region" aria-label="Non-wrapping items"' : ""} style={{ width: 142, maxWidth: "100%", minHeight: 110 }}>\n` +
                childCode(letters) +
                "\n</Flex>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Gap (gap) - 10 spacing tokens
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Uses the same spacing scale as Box, with zero meaning no space between items.
          </Box>
          <div style={appearanceGrid}>
            {GAPS.map((gap) => (
              <DemoCard
                key={gap}
                label={`gap={${gap}}`}
                description={gap === 0 ? "0 px" : `Spacing token ${gap}`}
              >
                <Flex
                  gap={gap}
                  bg="surface-subtle"
                  radius="xs"
                  p={2}
                  overflowX="auto"
                  data-gap-sample={String(gap)}
                >
                  <Items count={2} />
                </Flex>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={GAPS.map(
              (gap) =>
                `<Flex gap={${gap}} bg="surface-subtle" radius="xs" p={2} overflowX="auto">\n` +
                childCode(letters.slice(0, 2)) +
                "\n</Flex>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Row and column gap</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Explicit rowGap or columnGap overrides the matching axis of gap, including responsive
            gap.
          </Box>
          <div style={appearanceGrid}>
            {[
              { label: "rowGap={4}", rowGap: 4, columnGap: undefined },
              { label: "columnGap={4}", rowGap: undefined, columnGap: 4 },
              { label: "rowGap={1} columnGap={4}", rowGap: 1, columnGap: 4 },
              { label: "gap={3} rowGap={0}", rowGap: 0, columnGap: undefined },
            ].map(({ label, rowGap, columnGap }, index) => (
              <DemoCard key={label} label={label}>
                <Flex
                  wrap="wrap"
                  gap={index === 3 ? 3 : undefined}
                  rowGap={rowGap as 0 | 1 | 4 | undefined}
                  columnGap={columnGap as 4 | undefined}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  style={{ width: 142, maxWidth: "100%" }}
                  data-axis-gap={String(index)}
                >
                  <Items />
                </Flex>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={["rowGap={4}", "columnGap={4}", "rowGap={1} columnGap={4}", "gap={3} rowGap={0}"]
              .map(
                (props) =>
                  `<Flex wrap="wrap" ${props} bg="surface-subtle" p={2} radius="xs" style={{ width: 142, maxWidth: "100%" }}>\n` +
                  childCode(letters) +
                  "\n</Flex>",
              )
              .join("\n\n")}
          />
        </Flex>
      </Flex>
    </section>
  );
}
