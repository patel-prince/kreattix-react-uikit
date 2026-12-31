import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Select } from "./index";

describe("Select SSR", () => {
  it("renders an accessible selected trigger and serialized native form field", () => {
    const html = renderToString(
      <Select
        options={[{ value: "vue", label: "Vue" }]}
        defaultValue="vue"
        name="framework"
        aria-label="Framework"
        required
      />,
    );
    expect(html).toContain('role="combobox"');
    expect(html).toContain('aria-label="Framework"');
    expect(html).toContain("Vue");
    expect(html).toContain('name="framework"');
    expect(html).toContain('value="vue"');
  });

  it("renders a multiple summary and one native form entry per selected option", () => {
    const html = renderToString(
      <Select
        options={[
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
        ]}
        multiple
        defaultValue={["react", "vue"]}
        name="frameworks"
        aria-label="Frameworks"
        clearable
      />,
    );
    expect(html).toContain("React");
    expect(html).toContain("Vue");
    expect(html.match(/name="frameworks"/g)).toHaveLength(2);
    expect(html).toContain('value="react"');
    expect(html).toContain('value="vue"');
    expect(html).toContain('aria-label="Clear selection"');
  });
});
