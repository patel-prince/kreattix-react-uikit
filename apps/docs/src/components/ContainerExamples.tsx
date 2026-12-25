import { Box, Container, type ContainerProps, type ContainerSize } from "@kreattix/react-ui";
import { DemoCard } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const CONTAINER_SIZES: readonly ContainerSize[] = [
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "fluid",
  "full",
];
const sizeLabels = ["Default", ...CONTAINER_SIZES] as const;
const tracks = [
  ["< 576px", "None", "None", "None", "None", "None", "100%"],
  ["576-767px", "540px", "None", "None", "None", "None", "100%"],
  ["768-1023px", "768px", "768px", "None", "None", "None", "100%"],
  ["1024-1279px", "1024px", "1024px", "1024px", "None", "None", "100%"],
  ["1280-1439px", "1280px", "1280px", "1280px", "1280px", "None", "100%"],
  [">= 1440px", "1440px", "1440px", "1440px", "1440px", "1440px", "100%"],
];
function Content() {
  return (
    <Box bg="primary-subtle" border radius="xs" p={2}>
      Content
    </Box>
  );
}
function Sample({ id, props }: { id: string; props: ContainerProps }) {
  return (
    <Box bg="surface-subtle" border radius="sm" py={2}>
      <Container bg="surface" border {...props} data-container-sample={id}>
        <Content />
      </Container>
    </Box>
  );
}
const OVERRIDES: readonly { id: string; label: string; attrs: string; props: ContainerProps }[] = [
  { id: "no-padding", label: "No horizontal padding", attrs: "px={0}", props: { px: 0 } },
  {
    id: "responsive-padding",
    label: "Responsive horizontal padding",
    attrs: "px={{ xs: 2, md: 6, xl: 8 }}",
    props: { px: { xs: 2, md: 6, xl: 8 } },
  },
  { id: "max-width", label: "Custom maximum width", attrs: "maxW={300}", props: { maxW: 300 } },
  {
    id: "responsive-max",
    label: "Responsive maximum width",
    attrs: 'maxW={{ xs: "full", md: 400, xl: 600 }}',
    props: { maxW: { xs: "full", md: 400, xl: 600 } },
  },
  {
    id: "start",
    label: "Explicit width and start alignment",
    attrs: 'w={300} maxW="full" mx={0}',
    props: { w: 300, maxW: "full", mx: 0 },
  },
];
const sampleCode = (attrs: string) =>
  "<Container" +
  (attrs ? " " + attrs : "") +
  ' bg="surface" border>\n  <Box bg="primary-subtle" border radius="xs" p={2}>Content</Box>\n</Container>';

export function ContainerExamples() {
  return (
    <>
      <section data-kx-container-sizes="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Container sizes</h2>
        <Box as="p" m={0} mb={3} color="muted" style={{ fontSize: 13 }}>
          Container fills its available parent space, centers automatically and applies width caps
          based on the browser viewport. A named size starts capping at that breakpoint, not at a
          fixed maximum. Fluid and full are equivalent.
        </Box>
        <div style={{ display: "grid", gap: 12 }}>
          {sizeLabels.map((size) => (
            <DemoCard
              key={size}
              label={size === "Default" ? "Default (sm behavior)" : 'size="' + size + '"'}
            >
              <Sample
                id={size.toLowerCase()}
                props={{ size: size === "Default" ? undefined : size }}
              />
            </DemoCard>
          ))}
        </div>
        <ExampleCode
          code={sizeLabels
            .map((size) => sampleCode(size === "Default" ? "" : 'size="' + size + '"'))
            .join("\n\n")}
        />
      </section>
      <section data-kx-container-breakpoints="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Responsive maximum widths
        </h2>
        <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
          None means the container can fill its parent. Resize the browser to see these changes in
          the examples.
        </Box>
        <Box
          border
          radius="md"
          overflowX="auto"
          role="region"
          aria-label="Container breakpoint reference"
          tabIndex={0}
        >
          <table
            aria-label="Container breakpoint widths"
            style={{ borderCollapse: "collapse", width: "100%", fontSize: 13 }}
          >
            <thead>
              <tr style={{ background: "var(--kx-surface)", textAlign: "left" }}>
                {["Viewport", "Default / sm", "md", "lg", "xl", "2xl", "fluid / full"].map(
                  (heading) => (
                    <th
                      key={heading}
                      scope="col"
                      style={{ padding: 10, borderBottom: "1px solid var(--kx-border)" }}
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {tracks.map(([viewport, ...values]) => (
                <tr key={viewport}>
                  <th
                    scope="row"
                    style={{
                      padding: 10,
                      textAlign: "left",
                      borderBottom: "1px solid var(--kx-border)",
                    }}
                  >
                    {viewport}
                  </th>
                  {values.map((value, index) => (
                    <td
                      key={index}
                      style={{ padding: 10, borderBottom: "1px solid var(--kx-border)" }}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
      <section data-kx-container-overrides="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Inherited Box layout props
        </h2>
        <Box as="p" m={0} mb={3} color="muted" style={{ fontSize: 13 }}>
          Use Box props instead of adding another set of Container-specific sizing or spacing
          options.
        </Box>
        <div style={{ display: "grid", gap: 12 }}>
          {OVERRIDES.map((sample) => (
            <DemoCard key={sample.id} label={sample.label}>
              <Sample id={sample.id} props={sample.props} />
            </DemoCard>
          ))}
          <DemoCard label="Nested containers">
            <Container size="fluid" px={0} bg="surface" border>
              <Container px={2} data-container-sample="nested">
                <Content />
              </Container>
            </Container>
          </DemoCard>
          <DemoCard label="Semantic element">
            <Container
              as="section"
              aria-label="Container semantic demo"
              data-container-sample="semantic"
            >
              <Content />
            </Container>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            OVERRIDES.map((sample) => sampleCode(sample.attrs)).join("\n\n") +
            '\n\n<Container size="fluid" px={0} bg="surface" border>\n  <Container px={2}>\n    <Box bg="primary-subtle" border radius="xs" p={2}>Content</Box>\n  </Container>\n</Container>\n\n<Container as="section" aria-label="Container semantic demo">\n  <Box bg="primary-subtle" border radius="xs" p={2}>Content</Box>\n</Container>'
          }
        />
      </section>
    </>
  );
}
