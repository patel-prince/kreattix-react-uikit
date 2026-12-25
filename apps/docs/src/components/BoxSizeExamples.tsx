import { Box, Stack, Flex, ThemeProvider, useTheme } from "@kreattix/react-ui";
import { ExampleCode } from "./ExampleCode";
import { appearanceGrid, appearanceLabel } from "./DemoCard";

const SIZE_PIXEL_TOKENS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
] as const;
const SIZE_NAMED_TOKENS = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const SIZE_DEMOS = [
  { key: "w", label: "w={100} h={6}", props: { w: 100, h: 6 } },
  { key: "h", label: "h={8}", props: { h: 8, w: "full" } },
  { key: "minW", label: "w={8} minW={100}", props: { w: 8, minW: 100, h: 6 } },
  { key: "maxW", label: "w={300} maxW={200}", props: { w: 300, maxW: 200, h: 6 } },
  { key: "minH", label: "h={4} minH={8}", props: { h: 4, minH: 8, w: "full" } },
  { key: "maxH", label: "h={100} maxH={8}", props: { h: 100, maxH: 8, w: "full" } },
] as const;
const OVERFLOW_VALUES = ["auto", "hidden", "scroll", "visible"] as const;

export function BoxSizeExamples() {
  const { theme, sizeUnit } = useTheme();
  const rootTokens =
    typeof document !== "undefined" ? getComputedStyle(document.documentElement) : undefined;
  const activeSizeUnit =
    sizeUnit ?? (Number.parseFloat(rootTokens?.getPropertyValue("--kx-size-unit") ?? "") || 8);
  return (
    <section data-kx-box-sizes="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes and overflow</h2>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
        Control width, height, their minimums and maximums, and how content behaves when it exceeds
        the available space.
      </p>
      <Stack gap={5}>
        <Box border radius="md" p={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Size token scale</h3>
          <Box as="p" color="muted" mt={1} mb={2} style={{ fontSize: 13 }}>
            Values 0-10 use the theme size unit ({activeSizeUnit}px); 100-1000 are exact pixel
            sizes. Named sizes use the shared breakpoint dimensions; media query activation is
            separate.
          </Box>
          <Flex gap={2} wrap="wrap">
            {SIZE_PIXEL_TOKENS.map((value) => (
              <Box key={value} border radius="xs" p={2} bg="surface-subtle">
                <strong>{value}</strong> = {value <= 10 ? value * activeSizeUnit : value}px
              </Box>
            ))}
          </Flex>
          <Box as="h4" style={{ fontSize: 13, fontWeight: 600 }} mt={3} mb={2}>
            Named sizes
          </Box>
          <Flex gap={2} wrap="wrap">
            {SIZE_NAMED_TOKENS.map((value) => (
              <Box key={value} border radius="xs" p={2} bg="surface-subtle">
                <strong>{value}</strong>{" "}
                {rootTokens?.getPropertyValue(`--kx-breakpoint-${value}`).trim() ||
                  `var(--kx-breakpoint-${value})`}
              </Box>
            ))}
          </Flex>
          <Box
            bg="surface-subtle"
            p={2}
            mt={3}
            radius="xs"
            data-testid="box-named-token-scope"
            style={{ overflowX: "auto" }}
          >
            <Box as="code" display="block" mb={1}>
              w="xs"
            </Box>
            <Box
              w="xs"
              h={6}
              bg="primary-subtle"
              border
              radius="xs"
              p={2}
              data-testid="box-named-static"
            >
              Named width
            </Box>
            <Box as="code" display="block" mt={2} mb={1}>
              w={'{{ xs: "xs" }}'}
            </Box>
            <Box
              w={{ xs: "xs" }}
              h={6}
              bg="info-subtle"
              border
              radius="xs"
              p={2}
              data-testid="box-named-responsive"
            >
              Responsive named width
            </Box>
          </Box>
          <ExampleCode
            code={`<Box w="xs" h={6}>Named width</Box>\n<Box w={{ xs: "xs" }} h={6}>Responsive named width</Box>`}
          />
          <Box as="p" color="muted" mt={3} mb={0} style={{ fontSize: 13 }}>
            full = 100% of the containing dimension; screen = viewport width or height; auto =
            intrinsic/automatic sizing for width, height and minimums; none = no maximum limit.
          </Box>
        </Box>

        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Dimensions - 6 props</h3>
          <div style={appearanceGrid}>
            {SIZE_DEMOS.map(({ key, label, props }) => (
              <Box key={key} border radius="md" p={3} data-size-prop={key}>
                <Box as="code" display="block" style={appearanceLabel}>
                  {label}
                </Box>
                <Box
                  bg="surface-subtle"
                  radius="xs"
                  p={2}
                  mt={2}
                  style={{ minHeight: 125, overflow: "auto" }}
                >
                  <Box
                    {...props}
                    bg="primary-subtle"
                    radius="xs"
                    border
                    borderColor="primary"
                    display="flex"
                    style={{ alignItems: "center", justifyContent: "center" }}
                    data-size-sample=""
                  >
                    Content
                  </Box>
                </Box>
              </Box>
            ))}
          </div>
          <ExampleCode
            code={SIZE_DEMOS.map(({ props }) => {
              const attributes = Object.entries(props)
                .map(([key, value]) =>
                  typeof value === "number" ? `${key}={${value}}` : `${key}="${value}"`,
                )
                .join(" ");
              return `<Box ${attributes} bg="primary-subtle" radius="xs" border borderColor="primary" display="flex" style={{ alignItems: "center", justifyContent: "center" }}>Content</Box>`;
            }).join("\n")}
          />
        </Stack>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Customize the size unit</h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Use ThemeProvider sizeUnit to scale steps 0-10 within an application or subtree. Fixed
            pixel sizes remain unchanged.
          </Box>
          <div style={appearanceGrid}>
            {([4, 6, 8] as const).map((unit) => (
              <Box key={unit} border radius="md" p={3} data-size-unit={unit}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  sizeUnit={unit}
                </Box>
                <ThemeProvider theme={theme} sizeUnit={unit}>
                  <Flex gap={2} align="center" overflow="auto">
                    <Box
                      w={10}
                      h={6}
                      bg="primary-subtle"
                      border
                      radius="xs"
                      style={{ flexShrink: 0 }}
                      data-custom-step=""
                    />
                    <Box
                      w={100}
                      h={6}
                      bg="surface-subtle"
                      border
                      radius="xs"
                      style={{ flexShrink: 0 }}
                      data-custom-fixed=""
                    />
                  </Flex>
                </ThemeProvider>
                <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 12 }}>
                  Step 10 = {unit * 10}px; fixed = 100px
                </Box>
              </Box>
            ))}
          </div>
          <ExampleCode
            code={
              "<ThemeProvider sizeUnit={4}>\n  <Box w={10} h={6} /> {/* 40px by 24px */}\n  <Box w={100} h={6} /> {/* 100px by 24px */}\n</ThemeProvider>"
            }
          />
        </Box>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Responsive sizing and limits</h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            All six dimensions accept responsive objects. Missing breakpoints keep earlier values. A
            maximum can be reset to none at a larger breakpoint.
          </Box>
          <div style={appearanceGrid}>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2} style={appearanceLabel}>
                Responsive dimensions
              </Box>
              <Box bg="surface-subtle" p={2} radius="xs" style={{ overflow: "auto" }}>
                <Box
                  w={{ xs: 100, md: 200 }}
                  h={{ xs: 6, md: 8 }}
                  display={{ xs: "block", md: "inline-grid" }}
                  bg="info-subtle"
                  radius="xs"
                  data-testid="box-responsive-layout"
                >
                  Responsive layout
                </Box>
              </Box>
            </Box>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2} style={appearanceLabel}>
                Full width + maximum
              </Box>
              <Box bg="surface-subtle" p={2} radius="xs">
                <Box
                  w="full"
                  maxW={200}
                  h={6}
                  bg="primary-subtle"
                  radius="xs"
                  data-testid="box-size-full"
                >
                  Content
                </Box>
              </Box>
            </Box>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2} style={appearanceLabel}>
                Remove max limit
              </Box>
              <Box bg="surface-subtle" p={2} radius="xs">
                <Box
                  w="full"
                  maxW={{ xs: 100, md: "none" }}
                  h={6}
                  bg="success-subtle"
                  radius="xs"
                  data-testid="box-size-max-none"
                >
                  Content
                </Box>
              </Box>
            </Box>
          </div>
          <ExampleCode
            code={`<Box w={{ xs: 100, md: 200 }} h={{ xs: 6, md: 8 }} display={{ xs: "block", md: "inline-grid" }} bg="info-subtle" radius="xs">Responsive layout</Box>\n<Box w="full" maxW={200} h={6} bg="primary-subtle" radius="xs">Content</Box>\n<Box w="full" maxW={{ xs: 100, md: "none" }} h={6} bg="success-subtle" radius="xs">Content</Box>`}
          />
        </Box>

        {(["overflow", "overflowX", "overflowY"] as const).map((prop) => (
          <Stack gap={3} key={prop}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              {prop === "overflow"
                ? "Overflow - both axes"
                : prop === "overflowX"
                  ? "Horizontal overflow"
                  : "Vertical overflow"}{" "}
              ({prop})
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Compare auto, hidden, scroll and visible. The inner content is larger than its
              viewport. Scrollable examples support keyboard focus.
            </Box>
            <div style={appearanceGrid}>
              {OVERFLOW_VALUES.map((value) => {
                const scrollable = value === "auto" || value === "scroll";
                const label = prop + '="' + value + '"';
                return (
                  <Box
                    key={value}
                    border
                    radius="md"
                    p={3}
                    data-overflow-prop={prop}
                    data-overflow-value={value}
                  >
                    <Box as="code" display="block" mb={2} style={appearanceLabel}>
                      {label}
                    </Box>
                    <Box
                      bg="surface-subtle"
                      p={2}
                      radius="xs"
                      style={{ minHeight: 128, overflow: "hidden" }}
                    >
                      <Box
                        {...{ [prop]: value }}
                        w={100}
                        h={8}
                        border
                        borderStyle="dashed"
                        borderColor="primary"
                        bg="body"
                        radius="none"
                        tabIndex={scrollable ? 0 : undefined}
                        role={scrollable ? "region" : undefined}
                        aria-label={scrollable ? label + " example" : undefined}
                        data-overflow-sample=""
                      >
                        <Box
                          w={prop === "overflowY" ? 10 : 200}
                          h={prop === "overflowX" ? 5 : 100}
                          bg="primary-subtle"
                          p={2}
                        >
                          Oversized content
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </div>
            <ExampleCode
              code={OVERFLOW_VALUES.map((value) => {
                const scrollable = value === "auto" || value === "scroll";
                const access = scrollable
                  ? ` tabIndex={0} role="region" aria-label='${prop}="${value}" example'`
                  : "";
                return `<Box ${prop}="${value}" w={100} h={8} border borderStyle="dashed" borderColor="primary" bg="body" radius="none"${access}>\n  <Box w={${prop === "overflowY" ? 10 : 200}} h={${prop === "overflowX" ? 5 : 100}} bg="primary-subtle" p={2}>Oversized content</Box>\n</Box>`;
              }).join("\n\n")}
            />
          </Stack>
        ))}
        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Default sizing and overflow</h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Without dimension props, the Box follows its normal CSS layout. Without overflow props,
            overflow is visible. If either axis is scrollable or hidden, CSS may compute the other
            axis differently.
          </Box>
          <Box bg="surface-subtle" border radius="xs" p={2}>
            <Box bg="body" p={2} data-testid="box-size-default">
              Normal layout
            </Box>
          </Box>
          <ExampleCode code={'<Box bg="body" p={2}>Normal layout</Box>'} />
        </Box>
      </Stack>
    </section>
  );
}
