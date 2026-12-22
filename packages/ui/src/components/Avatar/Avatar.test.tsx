import { createRef } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../ThemeProvider";
import { Avatar } from "./Avatar";

function mockImage(mode: "load" | "error") {
  class MockImage {
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    complete = false;
    naturalWidth = 0;
    set src(_value: string) {
      queueMicrotask(() => {
        if (mode === "load") {
          this.complete = true;
          this.naturalWidth = 100;
          this.onload?.();
        } else {
          this.onerror?.();
        }
      });
    }
  }
  vi.stubGlobal("Image", MockImage);
}

describe("Avatar", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders initials from name when no src is provided", () => {
    render(<Avatar name="John Doe" />);
    const root = screen.getByRole("img", { name: "John Doe" });
    expect(screen.getByText("JD")).toBeInTheDocument();
    expect(root).toHaveAttribute("data-kx-avatar");
  });

  it("renders fallback when src has not loaded in jsdom", () => {
    render(<Avatar src="https://example.com/avatar.jpg" name="Jane Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Jane Doe" })).toBeInTheDocument();
  });

  it("uses icon and children as fallback content", () => {
    const { rerender } = render(<Avatar icon={<span data-testid="icon" />} name="John Doe" />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.queryByText("JD")).toBeNull();

    rerender(<Avatar>AB</Avatar>);
    expect(screen.getByText("AB")).toBeInTheDocument();

    rerender(
      <Avatar icon={<span data-testid="icon" />} fallback={<span data-testid="fallback" />}>
        AB
      </Avatar>,
    );
    expect(screen.getByTestId("fallback")).toBeInTheDocument();
    expect(screen.queryByTestId("icon")).toBeNull();
    expect(screen.queryByText("AB")).toBeNull();
  });

  it("uses the fallback icon from ThemeProvider", () => {
    render(
      <ThemeProvider components={{ Avatar: { fallbackIcon: <span data-testid="global-icon" /> } }}>
        <Avatar />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("global-icon")).toBeInTheDocument();
  });

  it("maps shape to radius and lets an explicit radius win", () => {
    const { rerender } = render(<Avatar name="John Doe" shape="square" />);
    expect(screen.getByRole("img").className).toContain("radius-md");

    rerender(<Avatar name="John Doe" shape="square" radius="none" />);
    expect(screen.getByRole("img").className).toContain("radius-none");

    rerender(<Avatar name="John Doe" />);
    expect(screen.getByRole("img").className).toContain("radius-full");
  });

  it("supports numeric and responsive sizes", () => {
    const { rerender } = render(<Avatar name="John Doe" size={56} />);
    const root = screen.getByRole("img");
    expect(root.style.getPropertyValue("--kx-avatar-size")).toBe("56px");
    expect(root.style.getPropertyValue("--kx-avatar-fs")).toBe("20px");

    rerender(<Avatar name="John Doe" size={{ xs: "sm", md: 72 }} />);
    expect(root.className).toMatch(/responsive/i);
    expect(root.style.getPropertyValue("--kx-avatar-size-xs")).toBe("32px");
    expect(root.style.getPropertyValue("--kx-avatar-fs-xs")).toBe("12px");
    expect(root.style.getPropertyValue("--kx-avatar-size-md")).toBe("72px");
    expect(root.style.getPropertyValue("--kx-avatar-fs-md")).toBe("26px");
  });

  it("renders status and hides it from assistive tech", () => {
    const { container } = render(<Avatar name="John Doe" status="online" />);
    const status = container.querySelector("[data-kx-avatar-status]");
    expect(status?.className).toContain("status-online");
    expect(status).toHaveAttribute("aria-hidden", "true");
  });

  it("applies per-part classNames and styles", () => {
    const { container } = render(
      <Avatar
        name="John Doe"
        status="busy"
        classNames={{ root: "part-root", fallback: "part-fallback", status: "part-status" }}
        styles={{
          root: { marginTop: 4 },
          fallback: { color: "red" },
          status: { borderWidth: 3 },
        }}
      />,
    );
    const root = container.querySelector("[data-kx-avatar]") as HTMLElement;
    expect(root).toHaveClass("part-root");
    expect(root).toHaveStyle({ marginTop: "4px" });
    expect(container.querySelector(".part-fallback")).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(container.querySelector(".part-status")?.getAttribute("style")).toContain(
      "border-width: 3px",
    );
  });

  it("forwards HTML props and ref to the root element", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} name="John Doe" title="User photo" className="custom-avatar" />);
    const root = screen.getByRole("img");
    expect(root).toHaveAttribute("title", "User photo");
    expect(root).toHaveClass("custom-avatar");
    expect(ref.current).toBe(root);
  });

  it("renders the loaded image with alt and image part classes", async () => {
    mockImage("load");
    const { container } = render(
      <Avatar
        src="https://example.com/photo.jpg"
        alt="Profile photo"
        classNames={{ image: "part-image" }}
        styles={{ image: { opacity: 0.8 } }}
      />,
    );
    const image = await waitFor(() => {
      const el = container.querySelector("[data-kx-avatar-image]");
      if (!el) throw new Error("image not loaded");
      return el;
    });
    expect(image).toHaveAttribute("alt", "Profile photo");
    expect(image).toHaveClass("part-image");
    expect(image).toHaveStyle({ opacity: "0.8" });
  });

  it("shows the fallback on image error and lets onError block it", async () => {
    mockImage("error");
    const onError = vi.fn();
    const { rerender } = render(
      <Avatar src="https://example.com/missing.jpg" name="John Doe" onError={onError} />,
    );
    await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
    expect(screen.getByText("JD")).toBeInTheDocument();

    const block = vi.fn(() => false);
    rerender(<Avatar src="https://example.com/missing-2.jpg" name="John Doe" onError={block} />);
    await waitFor(() => expect(block).toHaveBeenCalledTimes(1));
    expect(screen.queryByText("JD")).toBeNull();
    expect(document.querySelector("[data-kx-avatar-image]")).toBeInTheDocument();
  });
});

describe("Avatar.Group", () => {
  it("renders Avatar.Group with max overflow indicator", () => {
    render(
      <Avatar.Group max={2}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    expect(screen.getByText("+1")).toBeInTheDocument();
  });

  it("supports max object options and custom overflow content", () => {
    const { container, rerender } = render(
      <Avatar.Group max={{ count: 1, style: { color: "rgb(1, 2, 3)" }, className: "max-avatar" }}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
        <Avatar name="Diana" />
      </Avatar.Group>,
    );
    expect(container.querySelector(".max-avatar")).toHaveTextContent("+3");
    expect(container.querySelector(".max-avatar")).toHaveStyle({ color: "rgb(1, 2, 3)" });

    rerender(
      <Avatar.Group max={{ count: 1, render: (excess) => <span>{excess} hidden</span> }}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    expect(screen.getByText("2 hidden")).toBeInTheDocument();
    expect(screen.queryByText("+2")).toBeNull();
  });

  it("passes group size, radius and shape to child avatars and lets props win", () => {
    const { container } = render(
      <Avatar.Group size="lg" shape="square" radius="lg" max={2}>
        <Avatar name="Alice" />
        <Avatar name="Bob" radius="full" size="xs" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    const avatars = screen.getAllByRole("img");
    expect(avatars[0].className).toContain("size-lg");
    expect(avatars[0].className).toContain("radius-lg");
    expect(avatars[1].className).toContain("size-xs");
    expect(avatars[1].className).toContain("radius-full");
    expect(container.querySelector("[data-kx-avatar-excess]")?.className).toMatch(/radius-lg/i);
  });

  it("gives the overflow avatar the group radius or the theme default radius", () => {
    const { container, rerender } = render(
      <Avatar.Group radius="md" max={2}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    expect(container.querySelector("[data-kx-avatar-excess]")?.className).toMatch(/radius-md/i);
    expect(screen.getAllByRole("img")[0].className).toContain("radius-md");

    rerender(
      <ThemeProvider components={{ Avatar: { defaultProps: { radius: "sm" } } }}>
        <Avatar.Group max={2}>
          <Avatar name="Alice" />
          <Avatar name="Bob" />
          <Avatar name="Charlie" />
        </Avatar.Group>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-kx-avatar-excess]")?.className).toMatch(/radius-sm/i);
    expect(screen.getAllByRole("img")[0].className).toContain("radius-sm");
  });

  it("supports spacing, dir, parts and HTML props", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Avatar.Group
        ref={ref}
        id="team"
        dir="rtl"
        spacing={12}
        classNames={{ root: "group-root", excess: "group-excess" }}
        styles={{ root: { gap: 2 }, excess: { fontWeight: 700 } }}
        max={2}
      >
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    const group = container.querySelector("[data-kx-avatar-group]") as HTMLElement;
    expect(group).toHaveAttribute("id", "team");
    expect(group).toHaveAttribute("dir", "rtl");
    expect(group).toHaveClass("group-root");
    expect(group.style.getPropertyValue("--kx-avatar-group-spacing")).toBe("-12px");
    expect(group).toHaveStyle({ gap: "2px" });
    expect(ref.current).toBe(group);
    expect(container.querySelector(".group-excess")).toHaveTextContent("+1");
    expect(container.querySelector(".group-excess")).toHaveStyle({ fontWeight: "700" });
  });
});
