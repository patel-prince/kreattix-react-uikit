import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";
import { ThemeProvider } from "../ThemeProvider";

describe("Card", () => {
  it("renders with default outlined variant, lg radius, and data markers", () => {
    render(
      <Card data-testid="card">
        <Card.Header>Header</Card.Header>
        <Card.Body>Body</Card.Body>
        <Card.Footer>Footer</Card.Footer>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-outlined");
    expect(el.className).toContain("radius-lg");
    expect(el).toHaveAttribute("data-kx-card");
    expect(el).toHaveAttribute("data-variant", "outlined");
    expect(screen.getByText("Header")).toHaveAttribute("data-kx-card-header");
    expect(screen.getByText("Body")).toHaveAttribute("data-kx-card-body");
    expect(screen.getByText("Footer")).toHaveAttribute("data-kx-card-footer");
  });

  it("supports elevation, filled, padding, hoverable, and fullWidth", () => {
    render(
      <Card data-testid="card" variant="filled" elevation="md" padding="lg" hoverable fullWidth>
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("shadow-md");
    expect(el.className).toContain("padding-lg");
    expect(el.className).toContain("hoverable");
    expect(el.className).toContain("fullWidth");
  });

  it("respects ThemeProvider Card defaultProps", () => {
    render(
      <ThemeProvider components={{ Card: { defaultProps: { variant: "filled", padding: "sm" } } }}>
        <Card data-testid="card">Content</Card>
      </ThemeProvider>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("padding-sm");
  });

  it("renders structured Header with title, subtitle, avatar, and extra", () => {
    render(
      <Card>
        <Card.Header
          title="Title"
          subtitle="Subtitle"
          avatar={<span>AV</span>}
          extra={<button type="button">Edit</button>}
        />
      </Card>,
    );
    const header = screen.getByText("Title").closest("[data-kx-card-header]");
    expect(header).not.toBeNull();
    expect(screen.getByText("Subtitle")).toBeInTheDocument();
    expect(screen.getByText("AV")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
  });

  it("renders Card.Meta with avatar, title, and description", () => {
    render(
      <Card>
        <Card.Body>
          <Card.Meta avatar={<span>AL</span>} title="Ada" description="Programmer" />
        </Card.Body>
      </Card>,
    );
    const meta = screen.getByText("Ada").closest("[data-kx-card-meta]");
    expect(meta).not.toBeNull();
    expect(screen.getByText("AL")).toBeInTheDocument();
    expect(screen.getByText("Programmer")).toBeInTheDocument();
  });

  it("renders cover as a string or a Card.Cover element", () => {
    render(
      <div>
        <Card data-testid="string-cover" cover="https://example.com/a.png">
          <Card.Body>String cover</Card.Body>
        </Card>
        <Card data-testid="slot-cover">
          <Card.Cover src="https://example.com/b.png" alt="Blue" />
          <Card.Body>Slot cover</Card.Body>
        </Card>
      </div>,
    );
    const stringImg = screen.getByTestId("string-cover").querySelector("img");
    expect(stringImg).toHaveAttribute("src", "https://example.com/a.png");
    const slotImg = screen.getByAltText("Blue");
    expect(slotImg).toHaveAttribute("src", "https://example.com/b.png");
    expect(screen.getByTestId("slot-cover").querySelector("[data-kx-card-cover]")).not.toBeNull();
  });

  it("renders actions from the actions prop and Card.Actions", () => {
    render(
      <div>
        <Card
          data-testid="prop-actions"
          actions={[
            <button key="share" type="button">
              Share
            </button>,
            <button key="open" type="button">
              Open
            </button>,
          ]}
        >
          <Card.Body>Content</Card.Body>
        </Card>
        <Card data-testid="slot-actions">
          <Card.Actions>
            <button type="button">Custom</button>
          </Card.Actions>
        </Card>
      </div>,
    );
    const propActions = screen.getByTestId("prop-actions");
    expect(propActions.querySelector("[data-kx-card-actions]")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Share" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();
    expect(screen.getByTestId("slot-actions").querySelector("[data-kx-card-actions]")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Custom" })).toBeInTheDocument();
  });

  it("shows a skeleton and hides content while loading", () => {
    render(
      <Card data-testid="card" loading loadingRows={4}>
        <Card.Body>Hidden content</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el).toHaveAttribute("aria-busy", "true");
    expect(el).toHaveAttribute("data-loading", "true");
    expect(el.querySelector("[data-kx-card-skeleton]")).not.toBeNull();
    expect(el.querySelectorAll("[data-kx-card-skeleton] > div")).toHaveLength(4);
    expect(screen.queryByText("Hidden content")).toBeNull();
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });

  it("renders Card.Grid cells with span widths", () => {
    render(
      <Card data-testid="card">
        <Card.Body>
          <Card.Grid span={6}>Half</Card.Grid>
          <Card.Grid>Third</Card.Grid>
          <Card.Grid span={12}>Full</Card.Grid>
        </Card.Body>
      </Card>,
    );
    const grids = screen.getByTestId("card").querySelectorAll("[data-kx-card-grid]");
    expect(grids).toHaveLength(3);
    expect(parseFloat((grids[0] as HTMLElement).style.width)).toBeCloseTo(50, 1);
    expect(parseFloat((grids[1] as HTMLElement).style.width)).toBeCloseTo(33.33, 1);
    expect(parseFloat((grids[2] as HTMLElement).style.width)).toBeCloseTo(100, 1);
  });

  it("forwards ref, HTML props, classNames and styles to the root and parts", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Card
        ref={ref}
        data-testid="card"
        aria-label="Summary"
        classNames={{ root: "custom-root", title: "custom-title" }}
        styles={{ root: { opacity: 0.9 }, title: { letterSpacing: "1px" } }}
      >
        <Card.Header title="Title" />
        <Card.Body>Body</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("aria-label", "Summary");
    expect(el.className).toContain("custom-root");
    expect(el.style.opacity).toBe("0.9");
    const title = screen.getByText("Title");
    expect(title.className).toContain("custom-title");
    expect(title.style.letterSpacing).toBe("1px");
  });

  it("exposes Content, Media, and Actions aliases", () => {
    render(
      <Card>
        <Card.Media data-testid="media">Media</Card.Media>
        <Card.Content data-testid="content">Content</Card.Content>
        <Card.Actions data-testid="actions">Actions</Card.Actions>
      </Card>,
    );
    expect(screen.getByTestId("media")).toHaveAttribute("data-kx-card-cover");
    expect(screen.getByTestId("content")).toHaveAttribute("data-kx-card-body");
    expect(screen.getByTestId("actions")).toHaveAttribute("data-kx-card-actions");
  });
});
