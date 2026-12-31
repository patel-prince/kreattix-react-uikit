import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Input } from "./Input";
import { Label } from "../Label";

describe("Input server render", () => {
  it("renders native defaults and explicit accessible label association", () => {
    const html = renderToString(
      <>
        <Label htmlFor="query">Query</Label>
        <Input id="query" name="query" defaultValue="hello" clearable />
      </>,
    );
    expect(html).toContain('for="query"');
    expect(html).toContain('id="query"');
    expect(html).toContain('name="query"');
    expect(html).toContain('value="hello"');
    expect(html).toContain("variant-outline");
    expect(html).toContain('aria-label="Clear input"');
  });

  it("renders an invalid read-only input with no clear button", () => {
    const html = renderToString(
      <Input id="query" aria-label="Query" defaultValue="hello" error readOnly clearable />,
    );
    expect(html).toContain('aria-invalid="true"');
    expect(html.toLowerCase()).toContain('readonly=""');
    expect(html).not.toContain('aria-label="Clear input"');
  });
});
