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

  it("renders a status dot on a text badge", () => {
    const { container } = render(
      <Badge status color="success">
        Active
      </Badge>,
    );
    const dot = container.querySelector("[data-kx-badge-status]");
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("Active").closest("[data-kx-badge]")?.className).toContain(
      "color-success",
    );
    expect(container.querySelector("[data-kx-badge-overlay]")).toBeNull();
  });

  it("renders a standalone status dot with optional text", () => {
    const { container, rerender } = render(
      <Badge status color="success">
        Success
      </Badge>,
    );
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    expect(root).toHaveTextContent("Success");
    const dot = root.querySelector("[data-kx-badge-status]") as HTMLElement;
    expect(dot).toHaveAttribute("aria-hidden", "true");
    expect(dot.className).toContain("color-success");

    rerender(<Badge status color="danger" />);
    expect(root.querySelector("[data-kx-badge-status]")?.className).toContain("color-danger");
    expect(root).not.toHaveTextContent("Success");
  });

  it("animates the processing status and hides the dot when invisible", () => {
    const { container, rerender } = render(
      <Badge status color="primary" pulse>
        Processing
      </Badge>,
    );
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    expect(root.querySelector("[data-kx-badge-status]")?.className).toContain("statusProcessing");

    rerender(
      <Badge status color="primary" pulse invisible>
        Processing
      </Badge>,
    );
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
      expect(
        (indicator.querySelector("[data-kx-badge-scroll]") as HTMLElement).style.transform,
      ).toBe("translateY(1em)");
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

  it("renders the dot variant as a standalone decorative status", () => {
    const { container } = render(<Badge variant="dot" status color="success" size="sm" />);
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    const dot = root.querySelector("[data-kx-badge-status]") as HTMLElement;
    expect(root.className).toContain("variant-dot");
    expect(dot.className).toContain("status-dot-sm");
    expect(dot.className).toContain("color-success");
    expect(dot).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveTextContent("");
    expect(container.querySelector("[data-kx-badge-overlay]")).toBeNull();
  });

  it("supports anchorOrigin, offset and invisible", () => {
    const { container, rerender } = render(
      <Badge count={3} anchorOrigin={{ vertical: "bottom", horizontal: "left" }} offset={[6, 4]}>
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

    rerender(<Badge count={3} color="info" />);
    expect(container.querySelector("[data-kx-badge]")).toHaveTextContent("3");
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
      <ThemeProvider
        components={{ Badge: { defaultProps: { variant: "outline", color: "info" } } }}
      >
        <Badge>Info</Badge>
      </ThemeProvider>,
    );
    const el = screen.getByText("Info");
    expect(el.className).toContain("variant-outline");
    expect(el.className).toContain("color-info");
  });
});

describe("Badge status parts", () => {
  it("supports custom parts, styles, ref and HTML attributes", () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <Badge
        ref={ref}
        status
        color="info"
        id="status-badge"
        title="Status"
        classNames={{ root: "custom-root", status: "custom-status", indicator: "custom-indicator" }}
        styles={{ root: { padding: 4 }, status: { width: 12 }, indicator: { fontWeight: 700 } }}
      >
        Ready
      </Badge>,
    );
    const root = container.querySelector("[data-kx-badge-status-root]") as HTMLElement;
    expect(root).toHaveClass("custom-root");
    expect(root).toHaveAttribute("id", "status-badge");
    expect(root).toHaveAttribute("title", "Status");
    expect(root).toHaveStyle({ padding: "4px" });
    expect(ref.current).toBe(root);
    expect(root.querySelector(".custom-status")).toHaveStyle({ width: "12px" });
    expect(root.querySelector(".custom-indicator")).toHaveTextContent("Ready");
    expect(root.querySelector(".custom-indicator")).toHaveStyle({ fontWeight: "700" });
  });
});
