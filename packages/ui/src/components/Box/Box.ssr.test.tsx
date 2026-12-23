import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Box } from "./Box";

describe("Box server render", () => {
  it("renders the root with data attribute and utility classes", () => {
    const html = renderToString(
      <Box p={4} bg="surface" radius="md" border borderColor="primary">
        Content
      </Box>,
    );
    expect(html).toContain("data-kx-box");
    expect(html).toContain("p-4");
    expect(html).toContain("bg-surface");
    expect(html).toContain("borderColor-primary");
    expect(html).toContain("Content");
  });

  it("renders the as element and responsive spacing variables", () => {
    const html = renderToString(
      <Box as="section" p={{ xs: 2, md: 4 }}>
        Content
      </Box>,
    );
    expect(html).toContain("<section");
    expect(html).toContain("--kx-p-xs:var(--kx-space-2)");
    expect(html).toContain("--kx-p-md:var(--kx-space-4)");
  });

  it("merges classes and attributes into the asChild element", () => {
    const html = renderToString(
      <Box asChild p={2} bg="primary-alt">
        <a href="/home">Home</a>
      </Box>,
    );
    expect(html).toContain("<a");
    expect(html).toContain("data-kx-box");
    expect(html).toContain("bg-primary-alt");
    expect(html).toContain('href="/home"');
  });
});
