import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge server render", () => {
  it("renders a pill badge with text", () => {
    const html = renderToString(<Badge color="success">Active</Badge>);
    expect(html).toContain("data-kx-badge");
    expect(html).toContain("Active");
    expect(html).toContain("color-success");
  });

  it("renders a count overlay with capped content", () => {
    const html = renderToString(
      <Badge count={120}>
        <span>Inbox</span>
      </Badge>,
    );
    expect(html).toContain("data-kx-badge-overlay");
    expect(html).toContain("99+");
    expect(html).toContain("Inbox");
  });

  it("renders pulsing and standalone status output", () => {
    const html = renderToString(
      <>
        <Badge status color="primary" pulse>
          Processing
        </Badge>
        <Badge variant="dot" status color="success" />
      </>,
    );
    expect(html).toContain("data-kx-badge-status");
    expect(html).toContain("Processing");
    expect(html).toContain("statusProcessing");
    expect(html).toContain("variant-dot");
    expect(html).toContain("color-success");
  });
});
