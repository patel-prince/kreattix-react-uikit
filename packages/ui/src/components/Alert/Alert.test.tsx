import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../ThemeProvider";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders the default subtle/info/md alert with title, description and action", () => {
    render(
      <Alert title="Heads up" action={<button type="button">Retry</button>}>
        Something happened.
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("variant-subtle");
    expect(el.className).toContain("color-info");
    expect(el.className).toContain("radius-md");
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Something happened.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });

  it("applies explicit variant, color and radius classes", () => {
    render(
      <Alert variant="solid" color="danger" radius="lg">
        Error occurred
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("variant-solid");
    expect(el.className).toContain("color-danger");
    expect(el.className).toContain("radius-lg");
  });

  it("supports primary and default colors", () => {
    const { rerender } = render(<Alert color="primary">Brand message</Alert>);
    expect(screen.getByRole("alert").className).toContain("color-primary");

    rerender(<Alert color="default">Plain message</Alert>);
    expect(screen.getByRole("alert").className).toContain("color-default");
  });

  it("supports textColor on solid alerts and ignores it on other variants", () => {
    let background = "rgb(250, 204, 21)";
    const computed = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation(() => ({ backgroundColor: background }) as CSSStyleDeclaration);

    const { rerender } = render(
      <Alert variant="solid" color="warning">
        Default
      </Alert>,
    );
    const root = screen.getByRole("alert");
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("");

    rerender(
      <Alert variant="solid" color="warning" textColor="auto">
        Auto
      </Alert>,
    );
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("#000000");

    background = "rgb(79, 70, 229)";
    rerender(
      <Alert variant="solid" color="info" textColor="auto">
        Auto dark bg
      </Alert>,
    );
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("#ffffff");

    rerender(
      <Alert variant="solid" color="warning" textColor="light">
        Light
      </Alert>,
    );
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("#ffffff");

    rerender(
      <Alert variant="solid" color="warning" textColor="dark">
        Dark
      </Alert>,
    );
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("#000000");

    rerender(
      <Alert variant="outline" color="warning" textColor="light">
        Outline
      </Alert>,
    );
    expect(root.style.getPropertyValue("--kx-alert-fg")).toBe("");
    computed.mockRestore();
  });

  it("renders a custom icon and hides the icon when icon={false}", () => {
    const { rerender } = render(<Alert icon={<span data-testid="icon" />}>Message</Alert>);
    expect(screen.getByTestId("icon")).toBeInTheDocument();

    rerender(<Alert icon={false}>Message</Alert>);
    expect(screen.queryByTestId("icon")).toBeNull();
  });

  it("shows the close button only when closable and passes the click event to onClose", () => {
    const onClose = vi.fn();
    const { rerender } = render(<Alert>Message</Alert>);
    expect(screen.queryByRole("button", { name: "Close alert" })).toBeNull();

    rerender(
      <Alert color="danger" closable onClose={onClose}>
        Error occurred
      </Alert>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close alert" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose.mock.calls[0][0].type).toBe("click");
  });

  it("uses a custom closeLabel and does not hide itself without a parent update", () => {
    render(
      <Alert closable closeLabel="Dismiss">
        Message
      </Alert>,
    );
    const close = screen.getByRole("button", { name: "Dismiss" });
    fireEvent.click(close);
    expect(screen.getByText("Message")).toBeVisible();
  });

  it("forwards HTML props, role override and ref to the root element", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Alert ref={ref} id="save-alert" role="status" className="custom-alert">
        Saved
      </Alert>,
    );
    const el = screen.getByRole("status");
    expect(el).toHaveAttribute("id", "save-alert");
    expect(el.className).toContain("custom-alert");
    expect(ref.current).toBe(el);
  });

  it("accepts a closable object with a custom icon, disabled state and close label", () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Alert
        closable={{
          closeIcon: <span data-testid="custom-close" />,
          closeLabel: "Dismiss notice",
          onClose,
        }}
      >
        Message
      </Alert>,
    );
    const close = screen.getByRole("button", { name: "Dismiss notice" });
    expect(screen.getByTestId("custom-close")).toBeInTheDocument();
    fireEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <Alert closable={{ closeLabel: "Dismiss notice", disabled: true }}>Message</Alert>,
    );
    expect(screen.getByRole("button", { name: "Dismiss notice" })).toBeDisabled();
  });

  it("calls afterClose after a close click when the alert is removed", () => {
    const afterClose = vi.fn();
    const first = render(<Alert closable={{ onClose: () => {}, afterClose }}>Message</Alert>);
    first.unmount();
    expect(afterClose).not.toHaveBeenCalled();

    const onClose = vi.fn();
    const second = render(<Alert closable={{ onClose, afterClose }}>Message</Alert>);
    fireEvent.click(screen.getByRole("button", { name: "Close alert" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    second.unmount();
    expect(afterClose).toHaveBeenCalledTimes(1);
  });

  it("renders banner mode with no radius and a warning color by default", () => {
    render(
      <Alert banner title="Maintenance">
        Service is down.
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("banner");
    expect(el.className).toContain("color-warning");
    expect(el.className).toContain("radius-none");
  });

  it("keeps explicit or ThemeProvider color and radius in banner mode", () => {
    render(
      <ThemeProvider components={{ Alert: { defaultProps: { color: "info", radius: "lg" } } }}>
        <Alert banner>From theme</Alert>
      </ThemeProvider>,
    );
    const themed = screen.getByRole("alert");
    expect(themed.className).toContain("color-info");
    expect(themed.className).toContain("radius-lg");
  });

  it("keeps an explicit color and radius in banner mode", () => {
    render(
      <Alert banner color="danger" radius="md">
        Failed.
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("color-danger");
    expect(el.className).toContain("radius-md");
  });

  it("applies per-part classNames and styles", () => {
    render(
      <Alert
        title="Saved"
        action={<button type="button">Undo</button>}
        closable
        classNames={{
          root: "part-root",
          icon: "part-icon",
          content: "part-content",
          title: "part-title",
          description: "part-description",
          action: "part-action",
          close: "part-close",
        }}
        styles={{
          root: { marginTop: 4 },
          icon: { color: "red" },
          content: { paddingLeft: 2 },
          title: { fontSize: 20 },
          description: { fontSize: 12 },
          action: { gap: 4 },
          close: { opacity: 0.5 },
        }}
      >
        Details
      </Alert>,
    );
    const root = screen.getByRole("alert");
    expect(root).toHaveClass("part-root");
    expect(root).toHaveStyle({ marginTop: "4px" });
    expect(screen.getByText("Saved").closest(".part-title")).toHaveStyle({ fontSize: "20px" });
    expect(screen.getByText("Details").closest(".part-description")).toHaveStyle({
      fontSize: "12px",
    });
    expect(root.querySelector(".part-icon")).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(root.querySelector(".part-content")).toHaveStyle({ paddingLeft: "2px" });
    expect(root.querySelector(".part-action")).toHaveStyle({ gap: "4px" });
    expect(screen.getByRole("button", { name: "Close alert" })).toHaveClass("part-close");
    expect(screen.getByRole("button", { name: "Close alert" })).toHaveStyle({ opacity: "0.5" });
  });

  it("uses icons from ThemeProvider for each color", () => {
    render(
      <ThemeProvider components={{ Alert: { icons: { success: <span data-testid="global-check" /> } } }}>
        <Alert color="success">Saved</Alert>
      </ThemeProvider>,
    );
    expect(screen.getByTestId("global-check")).toBeInTheDocument();
  });

  it("prefers a direct icon prop over the ThemeProvider icon", () => {
    render(
      <ThemeProvider components={{ Alert: { icons: { success: <span data-testid="global-check" /> } } }}>
        <Alert color="success" icon={<span data-testid="local-check" />}>
          Saved
        </Alert>
      </ThemeProvider>,
    );
    expect(screen.getByTestId("local-check")).toBeInTheDocument();
    expect(screen.queryByTestId("global-check")).toBeNull();
  });
});

describe("Alert auto dismiss", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function mockMatchMedia(reduced: boolean) {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: reduced && query === "(prefers-reduced-motion: reduce)",
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        onchange: null,
        dispatchEvent: vi.fn(),
      })),
    );
  }

  it("calls onDismiss after autoDismiss", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(
      <Alert autoDismiss={5000} onDismiss={onDismiss}>
        Message
      </Alert>,
    );
    act(() => {
      vi.advanceTimersByTime(4999);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("pauses on hover and continues with the time that was left", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(
      <Alert autoDismiss={5000} onDismiss={onDismiss}>
        Message
      </Alert>,
    );
    const root = screen.getByRole("alert");
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    fireEvent.mouseEnter(root);
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    fireEvent.mouseLeave(root);
    act(() => {
      vi.advanceTimersByTime(1999);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("pauses while focus is inside and resumes when focus leaves", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(
      <Alert autoDismiss={1000} onDismiss={onDismiss} closable>
        Message
      </Alert>,
    );
    const close = screen.getByRole("button", { name: "Close alert" });
    act(() => {
      close.focus();
    });
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => {
      close.blur();
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("does not start when the user asks for reduced motion", () => {
    vi.useFakeTimers();
    mockMatchMedia(true);
    const onDismiss = vi.fn();
    render(
      <Alert autoDismiss={1000} onDismiss={onDismiss}>
        Message
      </Alert>,
    );
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it("pauses while the page is hidden and resumes when it is visible again", () => {
    vi.useFakeTimers();
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    const onDismiss = vi.fn();
    render(
      <Alert autoDismiss={1000} onDismiss={onDismiss}>
        Message
      </Alert>,
    );
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    hidden.mockReturnValue(false);
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("stops the timer when the close button is clicked", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const onDismiss = vi.fn();
    const afterClose = vi.fn();
    const { unmount } = render(
      <Alert
        autoDismiss={1000}
        closable={{ onClose, afterClose }}
        onDismiss={onDismiss}
      >
        Message
      </Alert>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close alert" }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    unmount();
    expect(afterClose).toHaveBeenCalledTimes(1);
  });

  it("calls afterClose when a dismissed alert is removed", () => {
    vi.useFakeTimers();
    const afterClose = vi.fn();
    const { unmount } = render(
      <Alert autoDismiss={500} onDismiss={() => {}} afterClose={afterClose}>
        Message
      </Alert>,
    );
    act(() => {
      vi.advanceTimersByTime(500);
    });
    unmount();
    expect(afterClose).toHaveBeenCalledTimes(1);
  });
});

describe("Alert.ErrorBoundary", () => {
  function Boom({ shouldThrow = true }: { shouldThrow?: boolean }) {
    if (shouldThrow) throw new Error("Chart failed");
    return <p>All good</p>;
  }

  it("catches a render error and shows an alert with the message", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();
    render(
      <Alert.ErrorBoundary onError={onError}>
        <Boom />
      </Alert.ErrorBoundary>,
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(screen.getByText("Chart failed")).toBeInTheDocument();
    expect(onError).toHaveBeenCalledTimes(1);
    consoleError.mockRestore();
  });

  it("renders a fallback function with the error and a reset action", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    let shouldFail = true;
    function Maybe() {
      if (shouldFail) throw new Error("Nope");
      return <p>Recovered</p>;
    }
    render(
      <Alert.ErrorBoundary
        fallback={({ error, reset }) => (
          <div>
            <span>{error.message}</span>
            <button
              type="button"
              onClick={() => {
                shouldFail = false;
                reset();
              }}
            >
              Try again
            </button>
          </div>
        )}
      >
        <Maybe />
      </Alert.ErrorBoundary>,
    );
    expect(screen.getByText("Nope")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("Recovered")).toBeInTheDocument();
    consoleError.mockRestore();
  });

  it("resets when a resetKey changes", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    function Maybe({ fail }: { fail: boolean }) {
      if (fail) throw new Error("Nope");
      return <p>Recovered</p>;
    }
    const { rerender } = render(
      <Alert.ErrorBoundary resetKeys={["a"]}>
        <Maybe fail />
      </Alert.ErrorBoundary>,
    );
    expect(screen.getByText("Nope")).toBeInTheDocument();
    rerender(
      <Alert.ErrorBoundary resetKeys={["b"]}>
        <Maybe fail={false} />
      </Alert.ErrorBoundary>,
    );
    expect(screen.getByText("Recovered")).toBeInTheDocument();
    consoleError.mockRestore();
  });
});
