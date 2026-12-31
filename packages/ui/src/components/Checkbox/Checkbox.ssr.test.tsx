import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox SSR", () => {
  it("renders native form attributes and mixed state without browser access", () => {
    const html = renderToString(
      <Checkbox
        label="Agreement"
        name="agree"
        value="yes"
        indeterminate
        required
        checkColor="auto"
      />,
    );
    expect(html).toContain('role="checkbox"');
    expect(html).toContain("check-auto");
    expect(html).toContain('aria-checked="mixed"');
    expect(html).toContain('name="agree"');
    expect(html).toContain('value="yes"');
    expect(html).toContain("Agreement");
  });
});
