import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";

describe("Card server render", () => {
  it("renders the root with data markers and content", () => {
    const html = renderToString(
      <Card>
        <Card.Header title="Title" subtitle="Subtitle" />
        <Card.Body>Body</Card.Body>
        <Card.Footer>Footer</Card.Footer>
      </Card>,
    );
    expect(html.startsWith("<div")).toBe(true);
    expect(html).toContain("data-kx-card");
    expect(html).toContain("data-variant=\"outlined\"");
    expect(html).toContain("Title");
    expect(html).toContain("Subtitle");
    expect(html).toContain("Body");
    expect(html).toContain("Footer");
  });

  it("renders cover, meta, actions, and grid", () => {
    const html = renderToString(
      <Card
        cover="https://example.com/cover.png"
        actions={[<button key="save">Save</button>]}
      >
        <Card.Body>
          <Card.Meta avatar={<span>AL</span>} title="Ada" description="Programmer" />
          <Card.Grid span={6}>Cell</Card.Grid>
        </Card.Body>
      </Card>,
    );
    expect(html).toContain("data-kx-card-cover");
    expect(html).toContain("https://example.com/cover.png");
    expect(html).toContain("data-kx-card-meta");
    expect(html).toContain("data-kx-card-actions");
    expect(html).toContain("data-kx-card-grid");
    expect(html).toContain("width:50%");
  });

  it("renders tabs and the active panel", () => {
    const html = renderToString(
      <Card
        tabs={[
          { key: "a", tab: "First", content: "Panel A" },
          { key: "b", tab: "Second", content: "Panel B" },
        ]}
      >
        <Card.Header title="Title" />
      </Card>,
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain('aria-label="Card tabs"');
    expect(html).toContain('role="tab"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain("data-kx-card-tabpanel");
    expect(html).toContain("Panel A");
    expect(html).not.toContain("Panel B");
  });

  it("renders size, shortcut header and two-sided tab extras", () => {
    const html = renderToString(
      <Card
        size="small"
        title="Shortcut title"
        extra={<button key="edit">Edit</button>}
        tabBarExtraContent={{ left: <span>Left</span>, right: <span>Right</span> }}
        tabs={[{ key: "a", tab: "A", content: "Panel A" }]}
      />,
    );
    expect(html).toContain('data-size="small"');
    expect(html).toContain("padding-sm");
    expect(html).toContain("data-kx-card-header");
    expect(html).toContain("Shortcut title");
    expect(html).toContain("Left");
    expect(html).toContain("Right");
  });

  it("renders the loading skeleton instead of content", () => {
    const html = renderToString(
      <Card loading loadingRows={2}>
        <Card.Body>Secret body</Card.Body>
      </Card>,
    );
    expect(html).toContain("aria-busy=\"true\"");
    expect(html).toContain("data-loading=\"true\"");
    expect(html).toContain("data-kx-card-skeleton");
    expect(html).toContain("Loading");
    expect(html).not.toContain("Secret body");
  });
});
