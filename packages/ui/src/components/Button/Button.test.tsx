import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, type ButtonLinkProps, type ButtonProps } from "./Button";
import { ThemeProvider } from "../ThemeProvider";

describe("Button", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders children and handles click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("data-kx-button");
    expect(btn).toHaveAttribute("type", "button");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables button when disabled or loading", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const disabledBtn = screen.getByRole("button", { name: "Save" });
    expect(disabledBtn).toBeDisabled();
    fireEvent.click(disabledBtn);
    expect(onClick).not.toHaveBeenCalled();

    rerender(<Button loading>Save</Button>);
    const loadingBtn = screen.getByRole("button", { name: "Save" });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    expect(loadingBtn).toHaveAttribute("data-loading", "true");
  });

  it("uses the shared decorative Spinner without changing its size or color through theme defaults", () => {
    const { rerender } = render(
      <ThemeProvider
        components={{ Spinner: { defaultProps: { size: "xl", color: "danger", variant: "dots" } } }}
      >
        <Button
          loading
          classNames={{ spinner: "part-spinner" }}
          styles={{ spinner: { marginInlineEnd: 3, width: 24, height: 20 } }}
        >
          Save
        </Button>
      </ThemeProvider>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    const spinner = button.querySelector(".part-spinner");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).toHaveAttribute("role", "presentation");
    expect(spinner?.className).toContain("size-xs");
    expect(spinner?.className).toContain("color-current");
    expect(spinner).toHaveStyle({ marginInlineEnd: "3px", width: "24px", height: "20px" });
    expect(spinner?.querySelector("svg > circle")).not.toBeNull();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    rerender(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" }).querySelector("svg")).toBeNull();
  });

  it("applies variant, color, size, radius and fullWidth classes", () => {
    render(
      <Button variant="outline" color="danger" size="lg" radius="full" fullWidth>
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("variant-outline");
    expect(btn.className).toContain("color-danger");
    expect(btn.className).toContain("lg");
    expect(btn.className).toContain("radius-full");
    expect(btn.className).toContain("fullWidth");
  });

  it("supports every variant and the danger shortcut", () => {
    const { rerender } = render(<Button variant="soft">Soft</Button>);
    expect(screen.getByRole("button", { name: "Soft" }).className).toContain("variant-soft");
    rerender(<Button variant="dashed">Dashed</Button>);
    expect(screen.getByRole("button", { name: "Dashed" }).className).toContain("variant-dashed");
    rerender(<Button variant="link">Link</Button>);
    expect(screen.getByRole("button", { name: "Link" }).className).toContain("variant-link");
    rerender(
      <Button color="primary" danger>
        Delete
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Delete" }).className).toContain("color-danger");
  });

  it("applies inverse as a semantic accent to all six existing variants", () => {
    const variants = ["solid", "outline", "ghost", "soft", "dashed", "link"] as const;
    const samples = (prefix: string) =>
      variants.map((variant) => (
        <Button key={variant} variant={variant} color="inverse">
          {prefix + variant}
        </Button>
      ));
    const { rerender } = render(
      <ThemeProvider theme="light">
        {samples("Outer ")}
        <ThemeProvider theme="dark">{samples("Nested ")}</ThemeProvider>
      </ThemeProvider>,
    );
    const check = (prefix: string, accent: string, on: string) => {
      for (const variant of variants) {
        const button = screen.getByRole("button", { name: prefix + variant });
        expect(button.className).toContain("color-inverse");
        expect(button.className).toContain("variant-" + variant);
        expect(button.style.getPropertyValue("--kx-btn-inverse-accent")).toBe(accent);
        expect(button.style.getPropertyValue("--kx-btn-inverse-on")).toBe(on);
        expect(button.style.getPropertyValue("--kx-btn-on")).toBe(variant === "solid" ? on : "");
      }
    };
    check("Outer ", "#000000", "#ffffff");
    check("Nested ", "#ffffff", "#000000");
    rerender(
      <ThemeProvider theme="dark">
        {samples("Outer ")}
        <ThemeProvider theme="light">{samples("Nested ")}</ThemeProvider>
      </ThemeProvider>,
    );
    check("Outer ", "#ffffff", "#000000");
    check("Nested ", "#000000", "#ffffff");
  });

  it("applies round and circle shapes", () => {
    const { rerender } = render(<Button shape="round">Round</Button>);
    expect(screen.getByRole("button", { name: "Round" }).className).toContain("shape-round");
    rerender(
      <Button shape="circle" size="sm" aria-label="Add">
        +
      </Button>,
    );
    const circle = screen.getByRole("button", { name: "Add" });
    expect(circle.className).toContain("shape-circle");
    expect(circle.className).toContain("sm");
  });

  it("places the icon before or after the label", () => {
    const { rerender } = render(<Button icon={<span data-testid="icon" />}>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    const iconWrapper = screen.getByTestId("icon").parentElement;
    expect(btn.firstElementChild).toBe(iconWrapper);

    rerender(
      <Button icon={<span data-testid="icon" />} iconPosition="end">
        Save
      </Button>,
    );
    expect(btn.lastElementChild).toBe(screen.getByTestId("icon").parentElement);
  });

  it("shows loading text and hides icons while loading", () => {
    const onClick = vi.fn();
    render(
      <Button
        loading
        loadingText="Saving"
        loadingIcon={<span data-testid="loader" />}
        icon={<span data-testid="icon" />}
        onClick={onClick}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Saving" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(screen.queryByTestId("icon")).toBeNull();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports a loading object with delay, icon and text", () => {
    vi.useFakeTimers();
    render(
      <Button
        loading={{ delay: 200, text: "Saving", icon: <span data-testid="loader" /> }}
        loadingText="Old text"
        loadingIcon={<span data-testid="old-loader" />}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByTestId("loader")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(screen.queryByTestId("old-loader")).toBeNull();
    expect(btn).toHaveTextContent("Saving");
  });

  it("renders a link when href is set and blocks it while disabled", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button href="/docs" target="_blank" onClick={onClick}>
        Docs
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAttribute("data-kx-button");
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button href="/docs" disabled onClick={onClick}>
        Docs
      </Button>,
    );
    const disabledLink = screen.getByRole("link", { name: "Docs" });
    expect(disabledLink).not.toHaveAttribute("href");
    expect(disabledLink).toHaveAttribute("aria-disabled", "true");
    expect(disabledLink).toHaveAttribute("tabindex", "-1");
    expect(
      fireEvent(
        disabledLink,
        new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 }),
      ),
    ).toBe(false);
    fireEvent.click(disabledLink);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("blocks auxiliary activation of disabled non-native Base UI buttons", () => {
    const onAuxClick = vi.fn();
    const { rerender } = render(
      <Button
        render={<div />}
        nativeButton={false}
        disabled
        focusableWhenDisabled
        onAuxClick={onAuxClick}
      >
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    fireEvent(button, new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 }));
    expect(onAuxClick).not.toHaveBeenCalled();
    rerender(
      <Button render={<div />} nativeButton={false} onAuxClick={onAuxClick}>
        Save
      </Button>,
    );
    fireEvent(
      screen.getByRole("button"),
      new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 }),
    );
    expect(onAuxClick).toHaveBeenCalledTimes(1);
  });

  it("keeps an explicit rel on links", () => {
    render(
      <Button href="/docs" target="_blank" rel="nofollow">
        Docs
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("rel", "nofollow");
  });

  it("applies per-part classNames and styles", () => {
    const { rerender } = render(
      <Button
        icon={<span data-testid="icon" />}
        classNames={{ root: "part-root", icon: "part-icon" }}
        styles={{ root: { marginTop: 4 }, icon: { color: "red" } }}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveClass("part-root");
    expect(btn).toHaveStyle({ marginTop: "4px" });
    expect(screen.getByTestId("icon").parentElement).toHaveClass("part-icon");
    expect(screen.getByTestId("icon").parentElement).toHaveStyle({ color: "rgb(255, 0, 0)" });

    rerender(
      <Button
        loading
        loadingText="Saving"
        loadingIcon={<span data-testid="loader" />}
        classNames={{
          spinner: "part-spinner",
          loadingIcon: "part-loader",
          loadingText: "part-text",
        }}
      >
        Save
      </Button>,
    );
    expect(screen.getByTestId("loader").parentElement).toHaveClass("part-loader");
    expect(screen.getByText("Saving")).toHaveClass("part-text");

    rerender(
      <Button loading classNames={{ spinner: "part-spinner" }}>
        Save
      </Button>,
    );
    expect(document.querySelector(".part-spinner")).not.toBeNull();
  });

  it("chooses a readable solid foreground for light computed backgrounds", () => {
    let background = "rgb(250, 204, 21)";
    const computed = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation(() => ({ backgroundColor: background }) as CSSStyleDeclaration);

    const { container, rerender } = render(
      <Button variant="solid" color="warning" textColor="auto">
        Warning
      </Button>,
    );
    const btn = container.querySelector("button") as HTMLButtonElement;
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");

    background = "rgb(79, 70, 229)";
    rerender(
      <Button variant="solid" color="primary" textColor="auto">
        Primary
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#ffffff");

    background = "rgb(250, 204, 21)";
    rerender(
      <Button variant="solid" color="neutral" textColor="auto">
        Neutral
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");
    computed.mockRestore();
  });

  it("keeps auto foreground stable and uses a safe hover surface after a hovered update", () => {
    let rest = "rgb(250, 204, 21)";
    let hover = "rgb(79, 70, 229)";
    vi.spyOn(window, "getComputedStyle").mockImplementation(
      (element) =>
        ({
          backgroundColor: (element as HTMLElement).style.backgroundColor.includes(
            "--kx-btn-accent",
          )
            ? rest
            : hover,
        }) as CSSStyleDeclaration,
    );
    const { rerender } = render(
      <Button color="warning" textColor="auto">
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    vi.spyOn(button, "matches").mockReturnValue(true);
    rerender(
      <Button color="yellow" textColor="auto">
        Save
      </Button>,
    );
    expect(button.style.getPropertyValue("--kx-btn-on")).toBe("#000000");
    expect(button.style.getPropertyValue("--kx-btn-on-hover")).toBe("#000000");
    expect(button.style.getPropertyValue("--kx-btn-auto-hover")).toBe(rest);
    rest = "rgb(79, 70, 229)";
    hover = "rgb(250, 204, 21)";
    rerender(
      <Button color="indigo" textColor="auto">
        Save
      </Button>,
    );
    expect(button.style.getPropertyValue("--kx-btn-on")).toBe("#ffffff");
    expect(button.style.getPropertyValue("--kx-btn-on-hover")).toBe("#ffffff");
    expect(button.style.getPropertyValue("--kx-btn-auto-hover")).toBe(rest);
  });

  it("uses fixed default foreground from the nearest theme and keeps it on hover", () => {
    const { rerender } = render(
      <ThemeProvider theme="light">
        <Button color="warning">Omitted</Button>
        <Button textColor="default" color="neutral">
          Explicit
        </Button>
        <ThemeProvider theme="dark">
          <Button textColor="default" color="warning">
            Nested
          </Button>
        </ThemeProvider>
      </ThemeProvider>,
    );
    const check = (label: string, expected: string) => {
      const button = screen.getByRole("button", { name: label });
      expect(button.style.getPropertyValue("--kx-btn-on")).toBe(expected);
      expect(button.style.getPropertyValue("--kx-btn-on-hover")).toBe(expected);
    };
    check("Omitted", "#ffffff");
    check("Explicit", "#ffffff");
    check("Nested", "#000000");
    rerender(
      <ThemeProvider theme="dark">
        <Button color="warning">Omitted</Button>
        <Button textColor="default" color="neutral">
          Explicit
        </Button>
        <ThemeProvider theme="light">
          <Button textColor="default" color="warning">
            Nested
          </Button>
        </ThemeProvider>
      </ThemeProvider>,
    );
    check("Omitted", "#000000");
    check("Explicit", "#000000");
    check("Nested", "#ffffff");
  });

  it("forces light or dark text on solid buttons and ignores it on other variants", () => {
    const computed = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation(() => ({ backgroundColor: "rgb(250, 204, 21)" }) as CSSStyleDeclaration);

    const { container, rerender } = render(
      <Button variant="solid" color="warning" textColor="light">
        Light
      </Button>,
    );
    const btn = container.querySelector("button") as HTMLButtonElement;
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#ffffff");

    rerender(
      <Button variant="solid" color="warning" textColor="dark">
        Dark
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");

    rerender(
      <Button variant="solid" color="warning" textColor="auto">
        Auto
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");

    rerender(
      <Button variant="outline" color="warning" textColor="light">
        Outline
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("");
    computed.mockRestore();
  });

  it("applies all 21 preset colors", () => {
    const presets = [
      "blue",
      "purple",
      "cyan",
      "green",
      "magenta",
      "pink",
      "red",
      "orange",
      "yellow",
      "volcano",
      "geekblue",
      "lime",
      "gold",
      "amber",
      "emerald",
      "teal",
      "sky",
      "indigo",
      "violet",
      "fuchsia",
      "rose",
    ] as const;
    const { rerender } = render(<Button color="blue">Preset</Button>);
    for (const preset of presets) {
      rerender(<Button color={preset}>Preset</Button>);
      expect(screen.getByRole("button", { name: "Preset" }).className).toContain(`color-${preset}`);
    }
  });

  it("supports the block alias for fullWidth", () => {
    render(<Button block>Block</Button>);
    expect(screen.getByRole("button", { name: "Block" }).className).toContain("fullWidth");
  });

  it("inserts a space between two Chinese characters unless turned off", () => {
    const { rerender } = render(<Button>提交</Button>);
    expect(screen.getByRole("button").textContent).toBe("提 交");

    rerender(<Button autoInsertSpace={false}>提交</Button>);
    expect(screen.getByRole("button").textContent).toBe("提交");

    rerender(<Button variant="link">提交</Button>);
    expect(screen.getByRole("button").textContent).toBe("提交");

    rerender(<Button variant="ghost">提交</Button>);
    expect(screen.getByRole("button").textContent).toBe("提交");

    rerender(<Button>保存草稿</Button>);
    expect(screen.getByRole("button").textContent).toBe("保存草稿");
  });

  it("shows a ripple on click and removes it after the animation", () => {
    vi.useFakeTimers();
    const { container } = render(<Button>Ripple</Button>);
    const btn = screen.getByRole("button", { name: "Ripple" });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();

    fireEvent.click(btn, { detail: 1, clientX: 10, clientY: 10 });
    const ripple = container.querySelector('[class*="ripple"]') as HTMLElement;
    expect(ripple).not.toBeNull();
    expect(ripple).toHaveAttribute("aria-hidden", "true");

    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(container.querySelector('[class*="ripple"]')).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();
  });

  it("keeps the ripple in sync with the duration token", () => {
    vi.useFakeTimers();
    const spy = vi.spyOn(window, "getComputedStyle").mockImplementation(
      () =>
        ({
          backgroundColor: "rgb(79, 70, 229)",
          getPropertyValue: (name: string) => (name === "--kx-duration-normal" ? "125ms" : ""),
        }) as CSSStyleDeclaration,
    );
    const { container } = render(<Button>Ripple</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Ripple" }), { detail: 1 });
    expect(container.querySelector('[class*="ripple"]')).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(311);
    });
    expect(container.querySelector('[class*="ripple"]')).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(2);
    });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();
    spy.mockRestore();
  });

  it("skips the ripple when off, disabled, or a link variant", () => {
    const { container, rerender } = render(<Button ripple={false}>Ripple off</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Ripple off" }), { detail: 1 });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();

    rerender(<Button disabled>Disabled</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Disabled" }), { detail: 1 });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();

    rerender(<Button variant="link">Link</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Link" }), { detail: 1 });
    expect(container.querySelector('[class*="ripple"]')).toBeNull();
  });

  it("composes state-based class and style callbacks with part styles", () => {
    const { rerender } = render(
      <Button
        className={({ disabled }) => (disabled ? "inactive" : "ready")}
        style={({ disabled }) => ({ marginLeft: disabled ? 8 : 4 })}
        styles={{ root: { marginTop: 3 } }}
        textColor="dark"
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveClass("ready");
    expect(btn).toHaveStyle({ marginLeft: "4px", marginTop: "3px" });
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");
    rerender(
      <Button
        loading
        href="/docs"
        className={({ disabled }) => (disabled ? "inactive" : "ready")}
        style={({ disabled }) => ({ marginLeft: disabled ? 8 : 4 })}
        styles={{ root: { marginTop: 3 } }}
        textColor="dark"
      >
        Save
      </Button>,
    );
    const anchor = screen.getByRole("link", { name: "Save" });
    expect(anchor).toHaveClass("inactive");
    expect(anchor).toHaveStyle({ marginLeft: "8px", marginTop: "3px" });
    expect(anchor).not.toHaveAttribute("href");
  });

  it("retains React 19 callback ref cleanup on button and link", () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { rerender, unmount } = render(<Button ref={ref}>Save</Button>);
    expect(ref).toHaveBeenCalledWith(screen.getByRole("button"));
    rerender(
      <Button href="/docs" ref={ref}>
        Docs
      </Button>,
    );
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenLastCalledWith(screen.getByRole("link"));
    unmount();
    expect(cleanup).toHaveBeenCalledTimes(2);
  });

  it("infers native anchor handlers and refs without Base UI methods", () => {
    const linkRef = createRef<HTMLAnchorElement>();
    const click = vi.fn();
    const typedLink: ButtonLinkProps = { href: "/docs", ref: linkRef, ping: "/ping" };
    const legacy: ButtonProps = {
      href: "/docs",
      form: "form-id",
      formAction: "/submit",
      formMethod: "post",
      formTarget: "_blank",
      formNoValidate: true,
      name: "legacy",
      value: "42",
      type: "submit",
      render: <span />,
      nativeButton: false,
    };
    const { rerender } = render(
      <Button
        {...typedLink}
        onClick={(event) => {
          event.preventDefault();
          click(event.currentTarget.href);
          expect("preventBaseUIHandler" in event).toBe(false);
        }}
      >
        Docs
      </Button>,
    );
    expect(linkRef.current?.tagName).toBe("A");
    expect(linkRef.current).toHaveAttribute("ping", "/ping");
    fireEvent.click(linkRef.current!);
    expect(click).toHaveBeenCalledWith(expect.stringContaining("/docs"));
    rerender(<Button {...legacy}>Legacy</Button>);
    const link = screen.getByRole("link", { name: "Legacy" });
    expect(link).toHaveAttribute("name", "legacy");
    for (const attribute of [
      "form",
      "formaction",
      "formmethod",
      "formtarget",
      "formnovalidate",
      "value",
      "type",
      "render",
      "nativebutton",
    ])
      expect(link).not.toHaveAttribute(attribute);
    rerender(<Button onClick={(event) => event.preventBaseUIHandler()}>Native button</Button>);
    fireEvent.click(screen.getByRole("button"));
  });

  it("avoids contrast probes for fixed, non-solid and inline auto buttons", () => {
    const computed = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation(() => ({ backgroundColor: "rgb(250, 204, 21)" }) as CSSStyleDeclaration);
    const items = (mode: "default" | "auto", variant: "solid" | "outline", inline = false) =>
      Array.from({ length: 100 }, (_, i) => (
        <Button
          key={i}
          textColor={mode}
          variant={variant}
          style={inline ? { backgroundColor: "#facc15" } : undefined}
        >
          Sample
        </Button>
      ));
    const { rerender } = render(<>{items("default", "solid")}</>);
    expect(computed).toHaveBeenCalledTimes(0);
    rerender(<>{items("auto", "outline")}</>);
    expect(computed).toHaveBeenCalledTimes(0);
    rerender(<>{items("auto", "solid", true)}</>);
    expect(computed).toHaveBeenCalledTimes(100);
    computed.mockClear();
    rerender(<>{items("auto", "solid")}</>);
    expect(computed).toHaveBeenCalledTimes(200);
  });

  it("forwards HTML props and ref to the button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} id="save-btn" type="submit" title="Save form">
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("id", "save-btn");
    expect(btn).toHaveAttribute("type", "submit");
    expect(btn).toHaveAttribute("title", "Save form");
    expect(ref.current).toBe(btn);
  });
});
