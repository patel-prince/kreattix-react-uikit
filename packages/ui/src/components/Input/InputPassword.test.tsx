import { createRef, useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./index";
import { ThemeProvider } from "../ThemeProvider";

describe("Input.Password", () => {
  it("starts masked and toggles the same native input without changing the value", () => {
    const onChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(
      <Input.Password
        aria-label="Password"
        name="password"
        autoComplete="current-password"
        defaultValue="secret123"
        onChange={onChange}
        ref={ref}
      />,
    );
    const input = screen.getByLabelText("Password");
    const show = screen.getByRole("button", { name: "Show password" });
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveAttribute("autocomplete", "current-password");
    expect(show).toHaveAttribute("type", "button");
    expect(show).toHaveAttribute("aria-controls", input.id);
    expect(ref.current).toBe(input);
    fireEvent.click(show);
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveValue("secret123");
    expect(ref.current).toBe(input);
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveValue("secret123");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("preserves controlled values, native callbacks, and consumer adornments", () => {
    const changes = vi.fn();
    function Demo() {
      const [value, setValue] = useState("old");
      return (
        <Input.Password
          id="custom-password"
          aria-label="Password"
          value={value}
          onChange={(event) => {
            changes(event.currentTarget.value);
            setValue(event.currentTarget.value);
          }}
          startIcon={<span data-testid="start" />}
          endIcon={<span data-testid="end" />}
          prefix={<span data-testid="prefix" />}
          suffix={<span data-testid="suffix" />}
          showCount
          maxLength={10}
        />
      );
    }
    render(<Demo />);
    const input = screen.getByLabelText("Password");
    for (const id of ["start", "end", "prefix", "suffix"]) {
      expect(screen.getByTestId(id)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: "Show password" })).toHaveAttribute(
      "aria-controls",
      "custom-password",
    );
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    fireEvent.change(input, { target: { value: "new" } });
    expect(input).toHaveValue("new");
    expect(changes).toHaveBeenCalledExactlyOnceWith("new");
    expect(screen.getByText("3 / 10")).toBeInTheDocument();
  });

  it("does not submit forms, permits read-only reveal, relocks when disabled", () => {
    const onSubmit = vi.fn((event) => event.preventDefault());
    const field = (disabled = false) => (
      <form onSubmit={onSubmit}>
        <Input.Password aria-label="Password" value="safe" readOnly disabled={disabled} />
      </form>
    );
    const { rerender } = render(field());
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("readonly");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
    expect(onSubmit).not.toHaveBeenCalled();
    rerender(field(true));
    expect(input).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "password");
    rerender(field());
    expect(input).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Show password" })).toBeEnabled();
  });

  it("retains native callback ref cleanup across visibility changes", () => {
    const cleanup = vi.fn();
    const ref = vi.fn((node: HTMLInputElement | null) => (node ? cleanup : undefined));
    const { unmount } = render(<Input.Password aria-label="Password" ref={ref} />);
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledOnce();
  });

  it("honors inherited input defaults and preserves a theme-provided end icon", () => {
    const defaults = {
      variant: "ghost" as const,
      size: "sm" as const,
      endIcon: <span data-testid="theme-end" />,
    };
    const { rerender } = render(
      <ThemeProvider components={{ Input: { defaultProps: defaults } }}>
        <Input.Password aria-label="Password" />
      </ThemeProvider>,
    );
    const input = screen.getByLabelText("Password");
    expect(input.parentElement?.className).toContain("variant-ghost");
    expect(input.parentElement?.className).toContain("size-sm");
    expect(screen.getByTestId("theme-end")).toBeInTheDocument();
    rerender(
      <ThemeProvider components={{ Input: { defaultProps: defaults } }}>
        <Input.Password aria-label="Password" variant="filled" disabled />
      </ThemeProvider>,
    );
    expect(input.parentElement?.className).toContain("variant-filled");
    expect(input).toBeDisabled();
    expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();
  });

  it("keeps the password masked during server rendering", () => {
    const html = renderToString(<Input.Password id="server" defaultValue="secret" />);
    expect(html).toContain('type="password"');
    expect(html).toContain('aria-label="Show password"');
    expect(html).toContain('aria-controls="server"');
  });

  it("supports controlled visibility, rejects unsolicited changes, and remasks while disabled", () => {
    const onVisibleChange = vi.fn();
    const view = (visible: boolean, disabled = false) => (
      <Input.Password
        aria-label="Controlled"
        visible={visible}
        disabled={disabled}
        onVisibleChange={onVisibleChange}
      />
    );
    const { rerender } = render(view(false));
    const input = screen.getByLabelText("Controlled");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(onVisibleChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(input).toHaveAttribute("type", "password");

    rerender(view(true));
    expect(input).toHaveAttribute("type", "text");
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(onVisibleChange).toHaveBeenLastCalledWith(false);
    expect(input).toHaveAttribute("type", "text");

    rerender(view(true, true));
    expect(input).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();
    expect(onVisibleChange).toHaveBeenCalledTimes(2);
    rerender(view(true));
    expect(input).toHaveAttribute("type", "text");
  });

  it("supports explicit initial visible state and reports uncontrolled toggles", () => {
    const change = vi.fn();
    render(
      <Input.Password aria-label="Initially visible" defaultVisible onVisibleChange={change} />,
    );
    const input = screen.getByLabelText("Initially visible");
    expect(input).toHaveAttribute("type", "text");
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(input).toHaveAttribute("type", "password");
    expect(change).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("warns only while focused when the native event reports Caps Lock, preserving handlers", () => {
    const onKeyDown = vi.fn();
    const onKeyUp = vi.fn();
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const view = (showCapsLockWarning = true, disabled = false) => (
      <Input.Password
        aria-label="Password"
        aria-describedby="hint"
        showCapsLockWarning={showCapsLockWarning}
        disabled={disabled}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );
    const { rerender } = render(view());
    const input = screen.getByLabelText("Password");
    const key = (type: "keydown" | "keyup", caps: boolean) => {
      const event = new KeyboardEvent(type, { key: "A", bubbles: true });
      Object.defineProperty(event, "getModifierState", {
        value: (name: string) => name === "CapsLock" && caps,
      });
      fireEvent(input, event);
    };
    key("keydown", true);
    expect(screen.queryByText("Caps Lock is on")).not.toBeInTheDocument();
    fireEvent.focus(input);
    key("keydown", true);
    const warning = screen.getByRole("status", { name: "" });
    expect(warning).toHaveAttribute("data-kx-password-caps-bubble");
    expect(input.parentElement?.querySelector("[data-kx-password-caps-icon]")).toBeInTheDocument();
    expect(input.parentElement?.parentElement?.className).not.toContain("withFeedback");
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(warning).toHaveTextContent("Caps Lock is on");
    expect(input.getAttribute("aria-describedby")).toContain(warning.id);
    expect(input.getAttribute("aria-describedby")).toContain("hint");
    key("keyup", false);
    expect(input.parentElement?.querySelector("[data-kx-password-caps-icon]")).toBeNull();
    expect(input.parentElement?.querySelector("[data-kx-password-caps-bubble]")).toBeNull();
    expect(screen.queryByText("Caps Lock is on")).not.toBeInTheDocument();
    key("keydown", true);
    fireEvent.blur(input);
    expect(screen.queryByText("Caps Lock is on")).not.toBeInTheDocument();
    expect(onFocus).toHaveBeenCalledOnce();
    expect(onBlur).toHaveBeenCalledOnce();
    expect(onKeyDown).toHaveBeenCalledTimes(3);
    expect(onKeyUp).toHaveBeenCalledOnce();
    fireEvent.focus(input);
    key("keydown", true);
    rerender(view(false));
    expect(screen.queryByText("Caps Lock is on")).not.toBeInTheDocument();
    rerender(view(true, true));
    key("keydown", true);
    expect(screen.queryByText("Caps Lock is on")).not.toBeInTheDocument();
  });

  it("keeps strengths local, rejects obvious patterns, updates controlled value and associations", () => {
    const view = (value: string, showStrength = true) => (
      <Input.Password
        aria-label="Password"
        value={value}
        onChange={() => {}}
        aria-describedby="hint"
        showStrength={showStrength}
      />
    );
    const { rerender } = render(view("Password123!"));
    const input = screen.getByLabelText("Password");
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Password strength: Weak");
    expect(status).not.toHaveTextContent("Password123!");
    expect(input.getAttribute("aria-describedby")).toContain(status.id);
    expect(input.getAttribute("aria-describedby")).toContain("hint");
    rerender(view("abababababab"));
    expect(status).toHaveTextContent("Weak");
    rerender(view("Good2026"));
    expect(status).toHaveTextContent("Medium");
    rerender(view("Tr0ub4dor!Kx5"));
    expect(status).toHaveTextContent("Strong");
    rerender(view(""));
    expect(status).toHaveTextContent("Not rated");
  });

  it("synchronizes uncontrolled strength after native reset, clear and composition", async () => {
    render(
      <form>
        <Input.Password aria-label="Password" defaultValue="abc" showStrength clearable />
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByLabelText("Password");
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Weak");
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "Tr0ub4dor!Kx5" } });
    expect(status).toHaveTextContent("Weak");
    fireEvent.compositionEnd(input);
    expect(status).toHaveTextContent("Strong");
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(status).toHaveTextContent("Not rated");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(status).toHaveTextContent("Weak"));
  });

  it("does not render optional feedback in SSR by default and keeps explicit initial strengths", () => {
    const empty = renderToString(<Input.Password defaultValue="abc" />);
    expect(empty).not.toContain("Caps Lock is on");
    expect(empty).not.toContain("Password strength:");
    const withStrength = renderToString(
      <Input.Password defaultValue="Tr0ub4dor!Kx5" showStrength />,
    );
    expect(withStrength).toContain("Password strength:");
    expect(withStrength).toContain("Strong");
    expect(withStrength).not.toContain("Caps Lock is on");
  });
});
