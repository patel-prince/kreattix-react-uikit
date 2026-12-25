import { Box, Stack, Flex } from "@kreattix/react-ui";
import { ExampleCode } from "./ExampleCode";
import { SPACES } from "./BoxExampleTokens";

const PADDING_DEMOS = [
  ["p", "All sides"],
  ["px", "Inline axis"],
  ["py", "Block axis"],
  ["pt", "Top"],
  ["pr", "Right (physical)"],
  ["pb", "Bottom"],
  ["pl", "Left (physical)"],
  ["ps", "Start (logical)"],
  ["pe", "End (logical)"],
] as const;

const MARGIN_DEMOS = [
  ["m", "All sides"],
  ["mx", "Inline axis"],
  ["my", "Block axis"],
  ["mt", "Top"],
  ["mr", "Right (physical)"],
  ["mb", "Bottom"],
  ["ml", "Left (physical)"],
  ["ms", "Start (logical)"],
  ["me", "End (logical)"],
] as const;

function SpacingGallery({ kind }: { kind: "padding" | "margin" }) {
  const demos = kind === "padding" ? PADDING_DEMOS : MARGIN_DEMOS;
  const code = demos.map(([prop]) => `<Box ${prop}={3}>Content</Box>`).join("\n");
  return (
    <Stack gap={3}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
        {kind === "padding" ? "Padding - 9 props" : "Margin - 9 props"}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
        }}
      >
        {demos.map(([prop, label]) => (
          <Box key={prop} border radius="md" p={3} data-spacing-prop={prop}>
            <Box as="code" color="text" display="block" style={{ fontSize: 13, fontWeight: 600 }}>
              {prop}={"{"}3{"}"}
            </Box>
            <Box as="span" color="muted" display="block" style={{ fontSize: 12 }} mb={2}>
              {label}
            </Box>
            {kind === "padding" ? (
              <Box {...{ [prop]: 3 }} bg="primary-subtle" border radius="xs">
                <Box bg="body" border radius="xs" p={2} textAlign="center" style={{ fontSize: 12 }}>
                  Content
                </Box>
              </Box>
            ) : (
              <Box bg="warning-subtle" border radius="xs" style={{ display: "flow-root" }}>
                <Box
                  {...{ [prop]: 3 }}
                  p={2}
                  bg="body"
                  border
                  radius="xs"
                  textAlign="center"
                  style={{ fontSize: 12 }}
                >
                  Content
                </Box>
              </Box>
            )}
          </Box>
        ))}
      </div>
      <ExampleCode code={code} />
    </Stack>
  );
}

export function BoxSpacingExamples() {
  return (
    <section>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Spacing</h2>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
        Use <code>p</code>, <code>px</code>, <code>py</code>, <code>pt</code>, <code>pr</code>,{" "}
        <code>pb</code>, <code>pl</code> for padding and the same keys with <code>m</code> for
        margin. Logical inline start/end use <code>ps</code>, <code>pe</code>, <code>ms</code>, and{" "}
        <code>me</code>. Padding accepts spacing tokens; margin also accepts <code>auto</code>.
        Every spacing prop takes a responsive object with <code>xs</code>, <code>sm</code>,{" "}
        <code>md</code>, <code>lg</code> and <code>xl</code> keys. Values carry forward; omitted
        breakpoints do not override shorthand. Axes override shorthand, physical sides override
        axes, and logical sides take precedence.
      </p>
      <Box border radius="md" p={3} mb={5}>
        <Box as="h3" style={{ fontSize: 15, fontWeight: 600, marginTop: 0 }}>
          Spacing token scale
        </Box>
        <Flex gap={2} wrap="wrap">
          {SPACES.map((token) => (
            <Box
              key={token}
              bg="surface-subtle"
              border
              radius="xs"
              p={2}
              style={{ minWidth: 65, textAlign: "center" }}
            >
              <strong>{token}</strong>
              <Box as="span" display="block" color="muted" style={{ fontSize: 12 }}>
                {token * 4}px
              </Box>
            </Box>
          ))}
        </Flex>
        <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 12 }}>
          Values are 4px increments at a 16px root size (stored in rem). Margin also accepts auto;
          padding does not.
        </Box>
      </Box>
      <Stack gap={5} mb={5}>
        <SpacingGallery kind="padding" />
        <SpacingGallery kind="margin" />
      </Stack>
      <Box border radius="md" p={3} mb={5}>
        <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: "0 0 8px" }}>
          Responsive breakpoints
        </Box>
        <Flex gap={2} wrap="wrap">
          {(
            [
              ["xs", "0px"],
              ["sm", "576px"],
              ["md", "768px"],
              ["lg", "1024px"],
              ["xl", "1280px"],
            ] as const
          ).map(([name, width]) => (
            <Box key={name} bg="surface-subtle" border radius="xs" px={3} py={2}>
              <strong>{name}</strong>{" "}
              <Box as="span" color="muted">
                {width}+
              </Box>
            </Box>
          ))}
        </Flex>
        <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 13 }}>
          Logical start/end are preferred for multilingual UI. Resize to see the responsive examples
          below.
        </Box>
      </Box>

      <Stack gap={4} data-kx-box-spacing="">
        <Box border radius="md" p={4}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Combining spacing
          </Box>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Start with a shorthand, then override an axis or a side. The highlighted area is
            padding.
          </Box>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
            }}
          >
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2}>
                p={"{"}4{"}"}
              </Box>
              <Box p={4} bg="primary-subtle" radius="xs" data-testid="box-base-padding">
                <Box bg="body" border radius="xs" p={1} textAlign="center">
                  Content
                </Box>
              </Box>
            </Box>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2}>
                p={"{"}4{"}"} px={"{"}6{"}"} pt={"{"}1{"}"}
              </Box>
              <Box
                p={4}
                px={6}
                pt={1}
                bg="primary-subtle"
                radius="xs"
                data-testid="box-combined-static"
              >
                <Box bg="body" border radius="xs" p={1} textAlign="center">
                  Content
                </Box>
              </Box>
            </Box>
          </div>
          <ExampleCode
            code={`<Box p={4} bg="primary-subtle" radius="xs">\n  <Box bg="body" border p={1}>Content</Box>\n</Box>\n\n<Box p={4} px={6} pt={1} bg="primary-subtle" radius="xs">\n  <Box bg="body" border p={1}>Content</Box>\n</Box>`}
          />
        </Box>

        <Box border radius="md" p={4}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Responsive spacing
          </Box>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Resize the browser to see the responsive values. The base shorthand stays active until
            its override begins.
          </Box>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2}>
                p={"{{ xs: 2, md: 4, xl: 10 }}"}
              </Box>
              <Box
                p={{ xs: 2, md: 4, xl: 10 }}
                bg="primary-subtle"
                radius="xs"
                data-testid="box-responsive-padding"
              >
                <Box bg="body" border radius="xs" p={1} textAlign="center">
                  Content
                </Box>
              </Box>
            </Box>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2}>
                p={"{"}4{"}"} px={"{{ md: 2 }}"}
              </Box>
              <Box
                p={4}
                px={{ md: 2 }}
                bg="success-subtle"
                radius="xs"
                data-testid="box-mixed-padding"
              >
                <Box bg="body" border radius="xs" p={1} textAlign="center">
                  Content
                </Box>
              </Box>
            </Box>
            <Box border radius="md" p={3}>
              <Box as="code" display="block" mb={2}>
                p={"{"}4{"}"} pt={"{{ sm: 1 }}"}
              </Box>
              <Box p={4} pt={{ sm: 1 }} bg="info-subtle" radius="xs" data-testid="box-mixed-side">
                <Box bg="body" border radius="xs" p={1} textAlign="center">
                  Content
                </Box>
              </Box>
            </Box>
          </div>
          <ExampleCode
            code={`<Box p={{ xs: 2, md: 4, xl: 10 }} bg="primary-subtle">Content</Box>\n<Box p={4} px={{ md: 2 }} bg="success-subtle">Content</Box>\n<Box p={4} pt={{ sm: 1 }} bg="info-subtle">Content</Box>`}
          />
        </Box>

        <Box border radius="md" p={4}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Logical spacing: LTR and RTL
          </Box>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            The same logical props flip automatically. Amber is the space outside the Box; purple is
            its padding.
          </Box>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
            }}
          >
            {(["ltr", "rtl"] as const).map((direction) => (
              <Box key={direction} border radius="md" p={3}>
                <Box as="strong" display="block" mb={2}>
                  {direction.toUpperCase()}
                </Box>
                <Box
                  bg="warning-subtle"
                  border
                  radius="xs"
                  style={{ display: "flow-root" }}
                  dir={direction}
                >
                  <Box
                    dir={direction}
                    p={1}
                    ps={4}
                    pe={2}
                    ms={3}
                    me={1}
                    border
                    radius="xs"
                    bg="primary-subtle"
                    data-testid={direction === "rtl" ? "box-logical-spacing" : "box-logical-ltr"}
                  >
                    <Box bg="body" border radius="xs" p={1} textAlign="center">
                      Content
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </div>
          <ExampleCode
            code={`<Box dir="ltr" p={1} ps={4} pe={2} ms={3} me={1} bg="primary-subtle">Content</Box>\n<Box dir="rtl" p={1} ps={4} pe={2} ms={3} me={1} bg="primary-subtle">Content</Box>`}
          />
        </Box>

        <Box border radius="md" p={4}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Center with auto margin
          </Box>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            A constrained Box centers itself when its inline margins are auto.
          </Box>
          <Box bg="warning-subtle" border radius="xs" w="full" maxW={400} p={2}>
            <Box
              mx="auto"
              maxW={200}
              bg="body"
              border
              radius="xs"
              p={2}
              textAlign="center"
              data-testid="box-auto-margin"
            >
              Centered content
            </Box>
          </Box>
          <ExampleCode
            code={`<Box w="full" maxW={400} bg="warning-subtle" p={2}>\n  <Box mx="auto" maxW={200} bg="body" p={2}>Centered content</Box>\n</Box>`}
          />
        </Box>
      </Stack>
    </section>
  );
}
