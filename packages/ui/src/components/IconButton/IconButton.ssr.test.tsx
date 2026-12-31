import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { IconButton } from "./IconButton";
import { ThemeProvider } from "../ThemeProvider";

describe("IconButton server render", () => {
  it("renders the native default button and accessible label", () => {
    const html = renderToString(<IconButton icon={<svg />} aria-label="Favorite" />);
    expect(html).toContain("<button");
    expect(html).toContain('aria-label="Favorite"');
    expect(html).toContain("variant-solid");
    expect(html).toContain("color-primary");
    expect(html).toContain("iconButton");
    expect(html).toContain("--kx-btn-on:#ffffff");
  });

  it("renders the dark default and inverse palette through Button", () => {
    const html = renderToString(
      <ThemeProvider theme="dark">
        <IconButton icon={<svg />} aria-label="Favorite" color="inverse" />
      </ThemeProvider>,
    );
    expect(html).toContain("color-inverse");
    expect(html).toContain("--kx-btn-inverse-accent:#ffffff");
    expect(html).toContain("--kx-btn-on:#000000");
  });

  it("renders a disabled busy anchor without navigation", () => {
    const html = renderToString(
      <IconButton href="/docs" loading icon={<svg />} aria-label="Docs" />,
    );
    expect(html).toContain("<a");
    expect(html).toContain('role="link"');
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('aria-disabled="true"');
    expect(html).not.toContain('href="/docs"');
    expect(html).toContain('aria-label="Docs"');
  });
});
