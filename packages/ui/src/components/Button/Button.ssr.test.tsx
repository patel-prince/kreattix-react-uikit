import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";
import { ThemeProvider } from "../ThemeProvider";

describe("Button server render", () => {
  it("renders a button with variant and color classes", () => {
    const html = renderToString(
      <Button variant="soft" color="success" shape="round">
        Save
      </Button>,
    );
    expect(html).toContain("data-kx-button");
    expect(html).toContain("variant-soft");
    expect(html).toContain("color-success");
    expect(html).toContain("shape-round");
    expect(html).toContain("Save");
  });

  it("renders a forced text color on solid buttons", () => {
    const html = renderToString(<Button textColor="light">Save</Button>);
    expect(html).toContain("--kx-btn-on:#ffffff");
  });

  it("renders the loading state", () => {
    const html = renderToString(
      <Button loading loadingText="Saving">
        Save
      </Button>,
    );
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("disabled");
    expect(html).toContain("Saving");
    expect(html).toContain("size-xs");
    expect(html).toContain("color-current");
    expect(html).toContain("<circle");
    expect(html).toContain('aria-hidden="true"');
  });

  it("renders an anchor when href is set", () => {
    const html = renderToString(
      <Button href="/docs" target="_blank">
        Docs
      </Button>,
    );
    expect(html).toContain("<a");
    expect(html).toContain('href="/docs"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("Docs");
  });
  it("renders a disabled link without a navigable destination on the server", () => {
    const html = renderToString(
      <Button href="/docs" loading>
        Docs
      </Button>,
    );
    expect(html).toContain('role="link"');
    expect(html).toContain('aria-disabled="true"');
    expect(html).not.toContain("href=");
  });
  it("renders the theme-fixed default foreground before hydration", () => {
    expect(renderToString(<Button>Default</Button>)).toContain("--kx-btn-on:#ffffff");
    const dark = renderToString(
      <ThemeProvider theme="dark">
        <Button textColor="default">Default</Button>
      </ThemeProvider>,
    );
    expect(dark).toContain("--kx-btn-on:#000000");
    expect(dark).toContain("--kx-btn-on-hover:#000000");
  });
  it("server renders inverse semantic accent in light and dark theme", () => {
    const light = renderToString(<Button color="inverse">Inverse</Button>);
    expect(light).toContain("--kx-btn-inverse-accent:#000000");
    expect(light).toContain("--kx-btn-on:#ffffff");
    const dark = renderToString(
      <ThemeProvider theme="dark">
        <Button color="inverse" variant="outline">
          Inverse outline
        </Button>
      </ThemeProvider>,
    );
    expect(dark).toContain("--kx-btn-inverse-accent:#ffffff");
    expect(dark).toContain("--kx-btn-inverse-on:#000000");
  });
});
