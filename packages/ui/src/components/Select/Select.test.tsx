import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createRef, useState } from "react";
import { Select } from "./index";
import { ThemeProvider } from "../ThemeProvider";
import { Form } from "../Form";

const OPTIONS = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

describe("Select", () => {
  it("renders trigger with placeholder and default outline/md classes", () => {
    render(<Select options={OPTIONS} aria-label="Framework" />);
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.className).toContain("variant-outline");
    expect(trigger.className).toContain("size-md");
    expect(trigger.textContent).toContain("Select...");
  });

  it("supports error, fullWidth, and defaultValue", () => {
    render(
      <Select
        options={OPTIONS}
        defaultValue="react"
        variant="filled"
        size="lg"
        error
        fullWidth
        aria-label="Framework"
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger.className).toContain("variant-filled");
    expect(trigger.className).toContain("size-lg");
    expect(trigger.className).toContain("fullWidth");
    expect(trigger.textContent).toContain("React");
  });

  it("respects ThemeProvider Select defaultProps", () => {
    render(
      <ThemeProvider components={{ Select: { defaultProps: { variant: "ghost", size: "sm" } } }}>
        <Select options={OPTIONS} aria-label="Framework" />
      </ThemeProvider>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger.className).toContain("variant-ghost");
    expect(trigger.className).toContain("size-sm");
  });

  it("exposes native form values, labels, validation state and trigger ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <form data-testid="form">
        <label htmlFor="framework">Framework</label>
        <p id="hint">Choose a framework</p>
        <Select
          id="framework"
          name="framework"
          options={OPTIONS}
          defaultValue="vue"
          required
          autoComplete="off"
          aria-describedby="hint"
          aria-invalid="true"
          ref={ref}
        />
      </form>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAccessibleDescription("Choose a framework");
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAttribute("aria-required", "true");
    expect(new FormData(screen.getByTestId("form") as HTMLFormElement).get("framework")).toBe(
      "vue",
    );
  });

  it("keeps controlled value authoritative, supports null and excludes disabled fields", () => {
    const view = (value: string | null, disabled = false) => (
      <form data-testid="form">
        <Select
          options={OPTIONS}
          name="framework"
          value={value}
          aria-label="Framework"
          disabled={disabled}
        />
      </form>
    );
    const { rerender } = render(view("react"));
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toHaveTextContent("React");
    rerender(view(null));
    expect(trigger).toHaveTextContent("Select...");
    rerender(view("svelte", true));
    expect(trigger).toBeDisabled();
    expect(new FormData(screen.getByTestId("form") as HTMLFormElement).has("framework")).toBe(
      false,
    );
  });

  it("retains the read-only selected value in form data without disabling the trigger", () => {
    render(
      <form data-testid="form">
        <Select
          options={OPTIONS}
          name="framework"
          defaultValue="vue"
          readOnly
          aria-label="Framework"
        />
      </form>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toBeEnabled();
    expect(trigger).toHaveAttribute("aria-readonly", "true");
    expect(new FormData(screen.getByTestId("form") as HTMLFormElement).get("framework")).toBe(
      "vue",
    );
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger).toHaveTextContent("Vue");
  });

  it("selects an enabled option and resets to the uncontrolled default", async () => {
    const onValueChange = vi.fn();
    render(
      <form data-testid="form">
        <Select
          options={OPTIONS}
          name="framework"
          defaultValue="react"
          onValueChange={onValueChange}
          aria-label="Framework"
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const option = await screen.findByRole("option", { name: "Vue" });
    fireEvent.keyDown(option, { key: "Enter" });
    await waitFor(() => expect(trigger).toHaveTextContent("Vue"));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("vue");
    expect(new FormData(screen.getByTestId("form") as HTMLFormElement).get("framework")).toBe(
      "vue",
    );
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(trigger).toHaveTextContent("React"));
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("keeps a stable native ref across rerenders and invokes React 19 cleanup", () => {
    const cleanup = vi.fn();
    const ref = vi.fn((node: HTMLButtonElement | null) => (node ? cleanup : undefined));
    const { rerender, unmount } = render(
      <Select options={OPTIONS} aria-label="Framework" ref={ref} />,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(ref).toHaveBeenCalledExactlyOnceWith(trigger);
    rerender(<Select options={OPTIONS} aria-label="Framework" variant="filled" ref={ref} />);
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledOnce();
  });

  it("clearable single emits null and onClear; controlled owner can reject or accept", () => {
    const onValueChange = vi.fn();
    const onClear = vi.fn();
    const { rerender } = render(
      <Select
        options={OPTIONS}
        value="vue"
        clearable
        onValueChange={onValueChange}
        onClear={onClear}
        aria-label="Framework"
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(trigger).toHaveTextContent("Vue");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(null);
    expect(onClear).toHaveBeenCalledOnce();
    expect(trigger).toHaveFocus();
    rerender(
      <Select
        options={OPTIONS}
        value={null}
        clearable
        onValueChange={onValueChange}
        onClear={onClear}
        aria-label="Framework"
      />,
    );
    expect(trigger).toHaveTextContent("Select...");
    expect(screen.queryByRole("button", { name: "Clear selection" })).not.toBeInTheDocument();
  });

  it("clears the injected Form.Item controlled value with no manual onClear", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ framework: "vue" }} onFinish={onFinish}>
        <Form.Item name="framework">
          <Select options={OPTIONS} clearable aria-label="Framework" />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toHaveTextContent("Vue");
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(trigger).toHaveTextContent("Select...");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ framework: null }));
  });

  it("preserves grouping, custom content, decorative icons and accessible option labels", async () => {
    render(
      <Select
        options={[
          {
            label: "Libraries",
            options: [{ value: "react", label: "React", icon: <span data-testid="icon">*</span> }],
          },
          { value: "vue", label: "Vue" },
        ]}
        renderOption={(option) => <strong>{option.label} framework</strong>}
        aria-label="Grouped"
      />,
    );
    fireEvent.keyDown(screen.getByRole("combobox", { name: "Grouped" }), { key: "ArrowDown" });
    const group = await screen.findByRole("group", { name: "Libraries" });
    expect(group).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /React/ })).toHaveTextContent("React framework");
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("option", { name: /Vue/ })).toBeInTheDocument();
  });

  it("selects multiple values, summarizes labels, serializes repeated form values and resets", async () => {
    const onValueChange = vi.fn();
    const onClear = vi.fn();
    render(
      <form data-testid="form">
        <Select
          options={OPTIONS}
          multiple
          defaultValue={["react"]}
          name="framework"
          clearable
          onValueChange={onValueChange}
          onClear={onClear}
          aria-label="Frameworks"
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const trigger = screen.getByRole("combobox", { name: "Frameworks" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const option = await screen.findByRole("option", { name: "Vue" });
    fireEvent.keyDown(option, { key: "Enter" });
    await waitFor(() => expect(trigger).toHaveTextContent("React +1"));
    expect(onValueChange).toHaveBeenLastCalledWith(["react", "vue"]);
    expect(new FormData(screen.getByTestId("form") as HTMLFormElement).getAll("framework")).toEqual(
      ["react", "vue"],
    );
    fireEvent.keyDown(option, { key: "Escape" });
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
    expect(onClear).toHaveBeenCalledOnce();
    expect(trigger).toHaveTextContent("Select...");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(trigger).toHaveTextContent("React"));
  });

  it("controlled multiple supports immutable values and hides clear for read-only and disabled", () => {
    function Demo() {
      const [value, setValue] = useState<readonly string[]>(["react", "vue"]);
      return (
        <Select
          options={OPTIONS}
          multiple
          value={value}
          onValueChange={setValue}
          clearable
          aria-label="Frameworks"
        />
      );
    }
    const { rerender } = render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("Select...");
    rerender(
      <Select
        options={OPTIONS}
        multiple
        value={["react", "vue"]}
        readOnly
        clearable
        aria-label="Frameworks"
      />,
    );
    expect(screen.queryByRole("button", { name: "Clear selection" })).not.toBeInTheDocument();
    rerender(
      <Select
        options={OPTIONS}
        multiple
        value={["react", "vue"]}
        disabled
        clearable
        aria-label="Frameworks"
      />,
    );
    expect(screen.queryByRole("button", { name: "Clear selection" })).not.toBeInTheDocument();
  });

  it("limits displayed labels without limiting selections, including 0/fractional/invalid settings", () => {
    const view = (maxVisibleValues?: number) => (
      <Select
        options={OPTIONS}
        multiple
        value={["react", "vue", "svelte"]}
        maxVisibleValues={maxVisibleValues}
        aria-label="Frameworks"
      />
    );
    const { rerender } = render(view());
    const trigger = screen.getByRole("combobox");
    const displayed = () =>
      trigger.querySelector('[class*="_value"] [aria-hidden="true"]')?.textContent ??
      trigger.querySelector('[class*="_value"]')?.textContent;
    expect(displayed()).toBe("React +2");
    expect(trigger.querySelector('[title="React, Vue, Svelte"]')).toBeInTheDocument();
    rerender(view(2));
    expect(displayed()).toBe("React, Vue +1");
    rerender(view(5));
    expect(displayed()).toBe("React, Vue, Svelte");
    rerender(view(0));
    expect(displayed()).toBe("3 selected");
    rerender(view(2.9));
    expect(displayed()).toBe("React, Vue +1");
    rerender(view(-4));
    expect(displayed()).toBe("3 selected");
    rerender(view(Infinity));
    expect(displayed()).toBe("React +2");
  });

  it("validates minimum natively, caps new options, re-enables after deselect and permits clear/reset", async () => {
    render(
      <form data-testid="form">
        <Select
          options={OPTIONS}
          multiple
          name="frameworks"
          defaultValue={["react"]}
          minSelectedValues={2}
          maxSelectedValues={2}
          clearable
          aria-label="Limited"
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByTestId("form") as HTMLFormElement;
    const trigger = screen.getByRole("combobox", { name: "Limited" });
    expect(form.checkValidity()).toBe(false);
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAccessibleDescription("Select at least 2 options.");
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const vue = await screen.findByRole("option", { name: "Vue" });
    fireEvent.keyDown(vue, { key: "Enter" });
    await waitFor(() => expect(form.checkValidity()).toBe(true));
    const svelte = screen.getByRole("option", { name: "Svelte" });
    expect(svelte).toHaveAttribute("aria-disabled", "true");
    fireEvent.keyDown(svelte, { key: "Enter" });
    expect(new FormData(form).getAll("frameworks")).toEqual(["react", "vue"]);
    expect(vue).not.toHaveAttribute("aria-disabled", "true");
    fireEvent.keyDown(vue, { key: "Enter" });
    await waitFor(() => expect(svelte).not.toHaveAttribute("aria-disabled", "true"));
    expect(form.checkValidity()).toBe(false);
    fireEvent.keyDown(vue, { key: "Escape" });
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(new FormData(form).getAll("frameworks")).toEqual([]);
    expect(form.checkValidity()).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(new FormData(form).getAll("frameworks")).toEqual(["react"]));
    expect(form.checkValidity()).toBe(false);
  });

  it("keeps controlled out-of-range selections and permits reducing them at the maximum", async () => {
    const change = vi.fn();
    render(
      <form data-testid="form">
        <Select
          options={OPTIONS}
          multiple
          value={["react", "vue", "svelte"]}
          maxSelectedValues={1}
          onValueChange={change}
          name="frameworks"
          aria-label="Limited"
        />
      </form>,
    );
    const form = screen.getByTestId("form") as HTMLFormElement;
    const trigger = screen.getByRole("combobox");
    expect(form.checkValidity()).toBe(false);
    expect(trigger).toHaveAccessibleDescription("Select at most 1 options.");
    expect(new FormData(form).getAll("frameworks")).toEqual(["react", "vue", "svelte"]);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const vue = await screen.findByRole("option", { name: "Vue" });
    expect(vue).not.toHaveAttribute("aria-disabled", "true");
    fireEvent.keyDown(vue, { key: "Enter" });
    expect(change).toHaveBeenCalledExactlyOnceWith(["react", "svelte"]);
    expect(new FormData(form).getAll("frameworks")).toEqual(["react", "vue", "svelte"]);
  });

  it("clamps contradictory and fractional limits, supports zero, and excludes native read-only/disabled validation", async () => {
    const view = (
      disabled = false,
      readOnly = false,
      minSelectedValues = 4,
      maxSelectedValues = 0,
    ) => (
      <form data-testid="form">
        <Select
          options={OPTIONS}
          multiple
          name="frameworks"
          minSelectedValues={minSelectedValues}
          maxSelectedValues={maxSelectedValues}
          disabled={disabled}
          readOnly={readOnly}
          aria-label="Limited"
        />
      </form>
    );
    const { rerender } = render(view());
    const form = screen.getByTestId("form") as HTMLFormElement;
    expect(form.checkValidity()).toBe(true);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    for (const option of await screen.findAllByRole("option"))
      expect(option).toHaveAttribute("aria-disabled", "true");
    rerender(view(true, false, 2.9, 3));
    expect(form.checkValidity()).toBe(true);
    rerender(view(false, true, 2.9, 3));
    expect(form.checkValidity()).toBe(true);
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-invalid", "true");
  });

  it("shows the placeholder for an unset Form.Item single-select sentinel", () => {
    render(
      <Form>
        <Form.Item name="framework">
          <Select options={OPTIONS} clearable aria-label="Unselected framework" />
        </Form.Item>
      </Form>,
    );
    expect(screen.getByRole("combobox", { name: "Unselected framework" })).toHaveTextContent(
      "Select...",
    );
    expect(screen.queryByRole("button", { name: "Clear selection" })).not.toBeInTheDocument();
  });
});
