import { useEffect, useRef, useState } from "react";
import { Box, Container, type ContainerProps } from "@kreattix/react-ui";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
import { CONTAINER_SIZES } from "./ContainerExamples";

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Size",
    fields: [
      { key: "size", options: CONTAINER_SIZES, responsive: false },
      { key: "w", options: ["full", "auto", 300, 500, 800] },
      { key: "maxW", options: ["none", "full", "xs", "sm", "md", "lg", "xl", "2xl", 300, 600] },
    ],
  },
  {
    label: "Spacing",
    fields: [
      { key: "px", options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12] },
      { key: "mx", options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, "auto"] },
    ],
  },
];

function ContainerPreview({ root }: { root: PlaygroundState }) {
  const ref = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState("");
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    function measure() {
      if (!element) return;
      const css = getComputedStyle(element);
      setMetrics(
        "Viewport: " +
          window.innerWidth +
          "px | max-width: " +
          css.maxWidth +
          " | rendered: " +
          Math.round(element.getBoundingClientRect().width) +
          "px",
      );
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [root]);
  return (
    <>
      <Box
        as="p"
        color="muted"
        m={0}
        mb={3}
        style={{ fontSize: 12 }}
        data-testid="container-metrics"
      >
        {metrics}
      </Box>
      <Box border radius="md" bg="surface-subtle" py={3}>
        <Container
          {...(root as ContainerProps)}
          ref={ref}
          bg="surface"
          border
          data-testid="container-playground-preview"
        >
          <Box bg="primary-subtle" border radius="xs" p={3}>
            Content
          </Box>
        </Container>
      </Box>
    </>
  );
}

export function ContainerPlayground() {
  return (
    <LayoutPlayground
      name="Container"
      groups={GROUPS}
      defaults={{}}
      labels={["Content"]}
      description="Try the sizing and inherited Box spacing props. Resize the browser to see breakpoint-dependent maximum widths; the rendered width also depends on available parent space."
      formatCode={(attrs) =>
        [
          'import { Box, Container } from "@kreattix/react-ui";',
          "",
          "<Container" + (attrs ? " " + attrs : "") + ' bg="surface" border>',
          '  <Box bg="primary-subtle" border radius="xs" p={3}>Content</Box>',
          "</Container>",
        ].join("\n")
      }
      renderPreview={(root) => <ContainerPreview root={root} />}
    />
  );
}
