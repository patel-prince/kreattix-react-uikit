import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef, type ChangeEvent } from "react";
import { describe, expect, it, vi } from "vitest";
import { Textarea } from "./Textarea";
import { ThemeProvider } from "../ThemeProvider";
import { Form } from "../Form";
import { resolveAutoSizeRows } from "./textareaAutosize";

describe("Textarea", () => {
  it("renders with default outline variant, md size, and 3 rows", () => {
    render(<Textarea placeholder="Write here" />);
    const el = screen.getByPlaceholderText("Write here");
    expect(el.tagName).toBe("TEXTAREA");
    expect(el).toHaveAttribute("rows", "3");
    expect(el.className).toContain("variant-outline");
    expect(el.className).toContain("size-md");
  });

  it("supports variant, size, resize, error, success, and fullWidth", () => {
    render(<Textarea placeholder="Bio" variant="filled" size="lg" resize="none" error fullWidth />);
    const el = screen.getByPlaceholderText("Bio");
    expect(el).toHaveAttribute("aria-invalid", "true");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("size-lg");
    expect(el.className).toContain("resize-none");
    expect(el.className).toContain("fullWidth");
  });

  it("respects ThemeProvider Textarea defaultProps", () => {
    render(
      <ThemeProvider components={{ Textarea: { defaultProps: { variant: "ghost", size: "sm" } } }}>
        <Textarea placeholder="Themed" />
      </ThemeProvider>,
    );
    const el = screen.getByPlaceholderText("Themed");
    expect(el.className).toContain("variant-ghost");
    expect(el.className).toContain("size-sm");
  });

  it("preserves native defaults, style, class and ref when optional count changes", () => {
    const ref = createRef<HTMLTextAreaElement>();
    const { rerender } = render(
      <Textarea
        ref={ref}
        aria-label="Description"
        defaultValue="Initial"
        className="custom"
        style={{ color: "red" }}
      />,
    );
    const native = ref.current!;
    expect(native).toHaveValue("Initial");
    expect(native).toHaveClass("custom");
    expect(native).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(native).not.toHaveAttribute("aria-describedby");
    fireEvent.change(native, { target: { value: "Typed" } });
    rerender(<Textarea ref={ref} aria-label="Description" defaultValue="Initial" showCount />);
    expect(ref.current).toBe(native);
    expect(native).toHaveValue("Typed");
    expect(native).toHaveAccessibleDescription("5");
    rerender(<Textarea ref={ref} aria-label="Description" defaultValue="Initial" />);
    expect(ref.current).toBe(native);
    expect(native).toHaveValue("Typed");
    expect(native).not.toHaveAttribute("aria-describedby");
  });

  it("uses stable callback refs and respects React 19 cleanup", () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { rerender, unmount } = render(<Textarea ref={ref} aria-label="Body" />);
    expect(ref).toHaveBeenCalledExactlyOnceWith(screen.getByRole("textbox", { name: "Body" }));
    rerender(<Textarea ref={ref} aria-label="Body" variant="filled" showCount />);
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledOnce();
  });

  it("counts normalized newlines and UTF-16 length, preserving aria-describedby", () => {
    render(
      <>
        <p id="help">Description help</p>
        <Textarea
          aria-label="Body"
          aria-describedby="help"
          showCount
          maxLength={20}
          defaultValue={"a\r\nb"}
        />
      </>,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    expect(field).toHaveAccessibleDescription("Description help 3 / 20");
    fireEvent.change(field, { target: { value: "A😀" } });
    expect(field).toHaveAccessibleDescription("Description help 3 / 20");
    fireEvent.change(field, { target: { value: "" } });
    expect(field).toHaveAccessibleDescription("Description help 0 / 20");
  });

  it("keeps controlled count authoritative and reports native changes", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Textarea aria-label="Body" value="owner" onChange={onChange} showCount />,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    fireEvent.change(field, { target: { value: "rejected" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(field).toHaveValue("owner");
    expect(field).toHaveAccessibleDescription("5");
    rerender(<Textarea aria-label="Body" value="updated" onChange={onChange} showCount />);
    expect(field).toHaveAccessibleDescription("7");
  });

  it("resynchronizes an uncontrolled count after native form reset", async () => {
    render(
      <form>
        <Textarea aria-label="Body" name="body" defaultValue="Initial" showCount autoSize />
        <button type="reset">Reset</button>
      </form>,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    fireEvent.change(field, { target: { value: "Longer value" } });
    expect(field).toHaveAccessibleDescription("12");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(field).toHaveAccessibleDescription("7"));
    expect(field).toHaveValue("Initial");
  });

  it("retains native submitted read-only value and excludes disabled fields", () => {
    render(
      <form data-testid="form">
        <Textarea name="read" aria-label="Read" defaultValue="retained" readOnly />
        <Textarea name="disabled" aria-label="Disabled" defaultValue="ignored" disabled />
        <Textarea name="required" aria-label="Required" required />
      </form>,
    );
    const form = screen.getByTestId("form") as HTMLFormElement;
    const data = new FormData(form);
    expect(data.get("read")).toBe("retained");
    expect(data.has("disabled")).toBe(false);
    expect(screen.getByRole("textbox", { name: "Required" })).toBeInvalid();
  });

  it("uses the native change path within Form.Item", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ body: "hello" }} onFinish={onFinish}>
        <Form.Item name="body">
          <Textarea aria-label="Body" showCount />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    expect(field).toHaveValue("hello");
    fireEvent.change(field, { target: { value: "new text" } });
    expect(field).toHaveAccessibleDescription("8");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ body: "new text" }));
  });

  it("normalizes autosize row bounds and owns manual resize only while enabled", () => {
    expect(resolveAutoSizeRows(true, 4)).toEqual({ minRows: 4, maxRows: Infinity });
    expect(resolveAutoSizeRows({ minRows: 4.8, maxRows: 2 }, 3)).toEqual({
      minRows: 4,
      maxRows: 4,
    });
    expect(resolveAutoSizeRows({ minRows: -1, maxRows: NaN }, 2)).toEqual({
      minRows: 2,
      maxRows: Infinity,
    });
    const { rerender } = render(
      <Textarea aria-label="Body" rows={4} resize="both" autoSize={{ minRows: 2, maxRows: 5 }} />,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    expect(field).toHaveAttribute("rows", "2");
    expect(field.className).toContain("autoSize");
    expect(field.className).not.toContain("resize-both");
    rerender(<Textarea aria-label="Body" rows={4} resize="both" />);
    expect(field).toHaveAttribute("rows", "4");
    expect(field.className).toContain("resize-both");
    expect(field.className).not.toContain("autoSize");
  });

  it("clears a native uncontrolled value, notifies change/clear once and restores focus", () => {
    const onChange = vi.fn((event: ChangeEvent<HTMLTextAreaElement>) => event.currentTarget.value);
    const onClear = vi.fn();
    render(
      <Textarea
        aria-label="Body"
        defaultValue="Initial"
        clearable
        showCount
        onChange={onChange}
        onClear={onClear}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    const button = screen.getByRole("button", { name: "Clear textarea" });
    fireEvent.click(button);
    expect(field).toHaveValue("");
    expect(field).toHaveAccessibleDescription("0");
    expect(field).toHaveFocus();
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange.mock.results[0]?.value).toBe("");
    expect(onClear).toHaveBeenCalledOnce();
    expect(screen.queryByRole("button", { name: "Clear textarea" })).toBeNull();
    fireEvent.change(field, { target: { value: "Again" } });
    expect(screen.getByRole("button", { name: "Clear textarea" })).toBeInTheDocument();
  });

  it("does not override a controlled parent who rejects clear", () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(
      <Textarea
        aria-label="Body"
        value="Owner"
        clearable
        showCount
        onChange={onChange}
        onClear={onClear}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    fireEvent.click(screen.getByRole("button", { name: "Clear textarea" }));
    expect(onChange).toHaveBeenCalledOnce();
    expect(onClear).toHaveBeenCalledOnce();
    expect(field).toHaveValue("Owner");
    expect(field).toHaveAccessibleDescription("5");
  });

  it("clears controlled Form.Item through ordinary onChange without requiring onClear", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ body: "hello" }} onFinish={onFinish}>
        <Form.Item name="body">
          <Textarea aria-label="Body" showCount clearable />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    fireEvent.click(screen.getByRole("button", { name: "Clear textarea" }));
    expect(field).toHaveValue("");
    expect(field).toHaveAccessibleDescription("0");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ body: "" }));
  });

  it("does not show clear for disabled/read-only controls and restores it after form reset", async () => {
    const { rerender } = render(
      <form>
        <Textarea aria-label="Body" defaultValue="Initial" clearable disabled />
        <button type="reset">Reset</button>
      </form>,
    );
    expect(screen.queryByRole("button", { name: "Clear textarea" })).toBeNull();
    rerender(
      <form>
        <Textarea aria-label="Body" defaultValue="Initial" clearable readOnly />
        <button type="reset">Reset</button>
      </form>,
    );
    expect(screen.queryByRole("button", { name: "Clear textarea" })).toBeNull();
    rerender(
      <form>
        <Textarea aria-label="Body" defaultValue="Initial" clearable />
        <button type="reset">Reset</button>
      </form>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear textarea" }));
    expect(screen.queryByRole("button", { name: "Clear textarea" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Clear textarea" })).toBeInTheDocument(),
    );
  });

  it("formats accessible count content and targets all named style slots", () => {
    render(
      <Textarea
        aria-label="Body"
        defaultValue="Hello"
        showCount
        clearable
        maxLength={20}
        countFormatter={(count, limit) => count + " of " + limit + " characters"}
        classNames={{
          root: "root-part",
          textarea: "text-part",
          count: "count-part",
          clearBtn: "clear-part",
        }}
        styles={{
          root: { marginTop: 3 },
          textarea: { color: "red" },
          count: { fontWeight: 600 },
          clearBtn: { padding: 2 },
        }}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Body" });
    expect(field).toHaveClass("text-part");
    expect(field).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(field.parentElement).toHaveClass("root-part");
    expect(field.parentElement).toHaveStyle({ marginTop: "3px" });
    expect(field).toHaveAccessibleDescription("5 of 20 characters");
    expect(screen.getByText("5 of 20 characters")).toHaveClass("count-part");
    expect(screen.getByText("5 of 20 characters")).toHaveStyle({ fontWeight: "600" });
    const clear = screen.getByRole("button", { name: "Clear textarea" });
    expect(clear).toHaveClass("clear-part");
    expect(clear).toHaveStyle({ padding: "2px" });
    fireEvent.change(field, { target: { value: "A" } });
    expect(field).toHaveAccessibleDescription("1 of 20 characters");
  });
});
