// @vitest-environment node
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Avatar } from "./Avatar";

describe("Avatar on the server", () => {
  it("renders initials fallback and an accessible name without a browser DOM", () => {
    const html = renderToString(<Avatar name="John Doe" status="online" />);
    expect(html).toContain("JD");
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="John Doe"');
    expect(html).toContain("data-kx-avatar-status");
  });

  it("renders icon fallback and group overflow without a browser DOM", () => {
    const html = renderToString(
      <Avatar.Group max={{ count: 1 }} size="sm">
        <Avatar name="Alice" />
        <Avatar name="Bob" icon={<span data-testid="icon">i</span>} />
      </Avatar.Group>,
    );
    expect(html).toContain("AL");
    expect(html).toContain("data-kx-avatar-excess");
    expect(html).toMatch(/\+\s*(<!-- -->)?1/);
    expect(html).toContain("size-sm");
  });

  it("renders numeric and responsive size variables without a browser DOM", () => {
    const html = renderToString(
      <Avatar name="Alice" size={{ xs: "sm", md: 72 }} shape="square" />,
    );
    expect(html).toMatch(/responsive/i);
    expect(html).toContain("--kx-avatar-size-md:72px");
    expect(html).toContain("radius-md");
  });
});
