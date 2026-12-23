import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { ButtonGroup } from "./ButtonGroup";

describe("ButtonGroup server render", () => {
  it("renders a group with shared child props and no extra wrapper", () => {
    const html = renderToString(
      <ButtonGroup variant="outline" size="sm">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );
    expect(html.startsWith("<div")).toBe(true);
    expect(html).toContain('role="group"');
    expect(html).toContain("data-kx-buttongroup");
    expect(html).toContain("variant-outline");
    expect(html).toContain("One");
  });

  it("renders detached and vertical groups", () => {
    const html = renderToString(
      <ButtonGroup orientation="vertical" attached={false} gap="lg">
        <Button>Top</Button>
      </ButtonGroup>,
    );
    expect(html).toContain("vertical");
    expect(html).toContain("detached");
    expect(html).toContain("gap-lg");
    expect(html).not.toContain("data-attached");
  });

  it("disables child buttons", () => {
    const html = renderToString(
      <ButtonGroup disabled>
        <Button>One</Button>
      </ButtonGroup>,
    );
    expect(html).toContain("disabled");
  });

  it("renders Split with a gap and no divider", () => {
    const html = renderToString(
      <ButtonGroup.Split trigger={<Button>More</Button>}>
        <Button>Save</Button>
      </ButtonGroup.Split>,
    );
    expect(html).not.toContain("data-kx-buttongroup-divider");
    expect(html).not.toContain("data-attached");
    expect(html).toContain("split");
    expect(html).toContain("Save");
    expect(html).toContain("More");
  });
});
