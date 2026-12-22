import { createRef } from "react";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../ThemeProvider";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children with default soft/primary/md/full classes", () => {
    render(<Badge>New</Badge>);
    const el = screen.getByText("New");
    expect(el.className).toContain("variant-soft");
    expect(el.className).toContain("color-primary");
    expect(el.className).toContain("size-md");
    expect(el.className).toContain("radius-full");
    expect(el).toHaveAttribute("data-kx-badge");
  });

  it("renders dot when dot prop is true on a text badge", () => {
    const { container } = render(<Badge dot color="success">Active</Badge>);
    const dot = container.querySelector("[data-kx-badge-dot]");
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("Active").className).toContain("color-success");
    expect(container.querySelector("[data-kx-badge-overlay]")).toBeNull();
  });

  it("renders a standalone status dot with optional text", () => {
    const { container, rerender } = render(<Badge status="success">Success</Badge>);
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    expect(root).toHaveTextContent("Success");
    const dot = root.querySelector("[data-kx-badge-status]") as HTMLElement;
    expect(dot).toHaveAttribute("aria-hidden", "true");
    expect(dot.className).toContain("color-success");

    rerender(<Badge status="error" />);
    expect(root.querySelector("[data-kx-badge-status]")?.className).toContain("color-danger");
    expect(root).not.toHaveTextContent("Success");
  });

  it("animates the processing status and hides the dot when invisible", () => {
    const { container, rerender } = render(<Badge status="processing">Processing</Badge>);
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    expect(root.querySelector("[data-kx-badge-status]")?.className).toContain("statusProcessing");

    rerender(<Badge status="processing" invisible>Processing</Badge>);
    expect(root.querySelector("[data-kx-badge-status]")).toBeNull();
    expect(root).toHaveTextContent("Processing");
  });

  it("wraps a child with a count indicator and caps the number at max", () => {
    const { container, rerender } = render(
      <Badge count={5}>
        <span>Inbox</span>
      </Badge>,
    );
    const indicator = container.querySelector("[data-kx-badge-indicator]") as HTMLElement;
    expect(indicator).toHaveTextContent("5");
    expect(indicator.className).toContain("pos-top-right");
    expect(indicator.className).toContain("variant-soft");
    expect(screen.getByText("Inbox")).toBeInTheDocument();

    rerender(
      <Badge count={120}>
        <span>Inbox</span>
      </Badge>,
    );
    expect(indicator).toHaveTextContent("99+");

    rerender(
      <Badge count={120} max={50}>
        <span>Inbox</span>
      </Badge>,
    );
    expect(indicator).toHaveTextContent("50+");
  });

  it("scrolls digits when the count changes and settles after the motion", () => {
    vi.useFakeTimers();
    try {
      const { container, rerender } = render(
        <Badge count={5}>
          <span>Inbox</span>
        </Badge>,
      );
      const indicator = container.querySelector("[data-kx-badge-indicator]") as HTMLElement;
      expect(indicator).toHaveTextContent("5");

      rerender(
        <Badge count={8}>
          <span>Inbox</span>
        </Badge>,
      );
      expect(indicator).toHaveTextContent("5678");
      const column = indicator.querySelector("[data-kx-badge-scroll]") as HTMLElement;
      expect(column.style.transform).toBe("translateY(-3em)");
      const units = [...column.children] as HTMLElement[];
      expect(units.slice(0, -1).every((unit) => unit.getAttribute("aria-hidden") === "true")).toBe(
        true,
      );
      expect(units[units.length - 1]).not.toHaveAttribute("aria-hidden");

      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(indicator).toHaveTextContent("8");
      expect(indicator.querySelectorAll("[data-kx-badge-digit]")).toHaveLength(1);

      rerender(
        <Badge count={7}>
          <span>Inbox</span>
        </Badge>,
      );
      expect(indicator).toHaveTextContent("87");
      expect((indicator.querySelector("[data-kx-badge-scroll]") as HTMLElement).style.transform).toBe(
        "translateY(1em)",
      );
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(indicator).toHaveTextContent("7");

      rerender(
        <Badge count={12}>
          <span>Inbox</span>
        </Badge>,
      );
      expect(indicator.querySelectorAll("[data-kx-badge-digit]")).toHaveLength(2);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(indicator).toHaveTextContent("12");
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not scroll capped or text counts", () => {
    const { container, rerender } = render(
      <Badge count={120}>
        <span>Inbox</span>
      </Badge>,
    );
    const indicator = container.querySelector("[data-kx-badge-indicator]") as HTMLElement;
    expect(indicator).toHaveTextContent("99+");
    expect(indicator.querySelector("[data-kx-badge-digit]")).toBeNull();

    rerender(
      <Badge count="NEW">
        <span>Inbox</span>
      </Badge>,
    );
    expect(indicator).toHaveTextContent("NEW");
    expect(indicator.querySelector("[data-kx-badge-digit]")).toBeNull();
  });

  it("hides a zero count unless showZero is set and accepts custom count content", () => {
    const { container, rerender } = render(
      <Badge count={0}>
        <span>Inbox</span>
      </Badge>,
    );
    expect(container.querySelector("[data-kx-badge-indicator]")).toBeNull();
    expect(screen.getByText("Inbox")).toBeInTheDocument();

    rerender(
      <Badge count={0} showZero>
        <span>Inbox</span>
      </Badge>,
    );
    expect(container.querySelector("[data-kx-badge-indicator]")).toHaveTextContent("0");

    rerender(
      <Badge count={<span data-testid="custom-count">NEW</span>}>
        <span>Inbox</span>
      </Badge>,
    );
    expect(screen.getByTestId("custom-count")).toBeInTheDocument();
  });

  it("shows a dot overlay on an element child and inline dot on a text badge", () => {
    const { container } = render(
      <Badge dot color="success">
        <span data-testid="icon" />
      </Badge>,
    );
    const indicator = container.querySelector("[data-kx-badge-indicator]") as HTMLElement;
    expect(indicator).toHaveTextContent("");
    expect(indicator.className).toContain("dotIndicator");
    expect(indicator.className).toContain("color-success");
    expect(container.querySelector("[data-kx-badge-overlay]")).toBeInTheDocument();
  });

  it("supports anchorOrigin, offset and invisible", () => {
    const { container, rerender } = render(
      <Badge
        count={3}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        offset={[6, 4]}
      >
        <span>Inbox</span>
      </Badge>,
    );
    const indicator = container.querySelector("[data-kx-badge-indicator]") as HTMLElement;
    expect(indicator.className).toContain("pos-bottom-left");
    expect(indicator.style.getPropertyValue("--kx-badge-offset-x")).toBe("6px");
    expect(indicator.style.getPropertyValue("--kx-badge-offset-y")).toBe("4px");

    rerender(
      <Badge count={3} invisible>
        <span>Inbox</span>
      </Badge>,
    );
    expect(container.querySelector("[data-kx-badge-indicator]")).toBeNull();
    expect(screen.getByText("Inbox")).toBeInTheDocument();
  });

  it("renders count without a child as a badge pill", () => {
    const { container, rerender } = render(<Badge count={7} variant="solid" color="danger" />);
    const pill = container.querySelector("[data-kx-badge]") as HTMLElement;
    expect(pill).toHaveTextContent("7");
    expect(pill.className).toContain("variant-solid");
    expect(pill.className).toContain("color-danger");

    rerender(<Badge count={0} />);
    expect(container.querySelector("[data-kx-badge]")).toBeNull();

    rerender(<Badge count={0} showZero />);
    expect(screen.getByText("0")).toBeInTheDocument();

    rerender(<Badge dot count={3} color="info" />);
    expect(container.querySelector("[data-kx-badge-dot]")).toBeInTheDocument();
    expect(container.querySelector("[data-kx-badge]")?.className).toContain("color-info");
  });

  it("applies per-part classNames and styles and forwards HTML props and ref", () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <Badge
        ref={ref}
        count={4}
        title="Unread"
        className="custom-badge"
        classNames={{ root: "part-root", anchor: "part-anchor", indicator: "part-indicator" }}
        styles={{ root: { marginTop: 4 }, indicator: { fontWeight: 700 } }}
      >
        <span>Inbox</span>
      </Badge>,
    );
    const root = container.querySelector("[data-kx-badge]") as HTMLElement;
    expect(root).toHaveClass("custom-badge", "part-root");
    expect(root).toHaveAttribute("title", "Unread");
    expect(root).toHaveStyle({ marginTop: "4px" });
    expect(ref.current).toBe(root);
    expect(container.querySelector(".part-anchor")).toBeInTheDocument();
    expect(container.querySelector(".part-indicator")).toHaveStyle({ fontWeight: "700" });
  });

  it("uses ThemeProvider defaultProps", () => {
    render(
      <ThemeProvider components={{ Badge: { defaultProps: { variant: "outline", color: "info" } } }}>
        <Badge>Info</Badge>
      </ThemeProvider>,
    );
    const el = screen.getByText("Info");
    expect(el.className).toContain("variant-outline");
    expect(el.className).toContain("color-info");
  });
});

describe("Badge.Ribbon", () => {
  it("renders ribbon text with placement, color and size classes", () => {
    const { container, rerender } = render(
      <Badge.Ribbon text="New">
        <span>Card</span>
      </Badge.Ribbon>,
    );
    const ribbon = container.querySelector("[data-kx-badge-ribbon]") as HTMLElement;
    expect(ribbon).toHaveTextContent("New");
    expect(ribbon.className).toContain("ribbon-end");
    expect(ribbon.className).toContain("color-danger");
    expect(ribbon.className).toContain("ribbon-size-md");

    rerender(
      <Badge.Ribbon text="Hot" placement="start" color="info" size="sm">
        <span>Card</span>
      </Badge.Ribbon>,
    );
    expect(ribbon.className).toContain("ribbon-start");
    expect(ribbon.className).toContain("color-info");
    expect(ribbon.className).toContain("ribbon-size-sm");
  });

  it("applies ribbon parts and forwards ref and HTML props", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Badge.Ribbon
        ref={ref}
        text="New"
        id="ribbon-card"
        title="Ribbon card"
        classNames={{ root: "ribbon-root-part", ribbon: "ribbon-part" }}
        styles={{ root: { padding: 4 }, ribbon: { letterSpacing: "0.04em" } }}
      >
        <span>Card</span>
      </Badge.Ribbon>,
    );
    const root = container.querySelector("[data-kx-badge-ribbon-root]") as HTMLElement;
    expect(root).toHaveClass("ribbon-root-part");
    expect(root).toHaveAttribute("id", "ribbon-card");
    expect(root).toHaveAttribute("title", "Ribbon card");
    expect(root).toHaveStyle({ padding: "4px" });
    expect(ref.current).toBe(root);
    const ribbon = container.querySelector("[data-kx-badge-ribbon]") as HTMLElement;
    expect(ribbon.style.letterSpacing).toBe("0.04em");
  });
});
