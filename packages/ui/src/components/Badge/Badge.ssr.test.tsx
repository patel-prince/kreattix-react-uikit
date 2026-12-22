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

  it("renders status and ribbon output", () => {
    const html = renderToString(
      <>
        <Badge status="processing">Processing</Badge>
        <Badge.Ribbon text="New">
          <span>Card</span>
        </Badge.Ribbon>
      </>,
    );
    expect(html).toContain("data-kx-badge-status");
    expect(html).toContain("Processing");
    expect(html).toContain("data-kx-badge-ribbon");
    expect(html).toContain("New");
  });
});
