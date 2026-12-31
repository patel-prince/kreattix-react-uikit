import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Textarea } from "./Textarea";

describe("Textarea server render", () => {
  it("renders native defaults and label association without client measurement", () => {
    const html = renderToString(
      <>
        <label htmlFor="body">Description</label>
        <Textarea id="body" name="body" defaultValue="Hello" />
      </>,
    );
    expect(html).toContain('for="body"');
    expect(html).toContain('id="body"');
    expect(html).toContain('name="body"');
    expect(html).toContain('rows="3"');
    expect(html).toContain("variant-outline");
    expect(html).toContain(">Hello</textarea>");
  });

  it("renders an accessible initial count, row bounds and error semantics", () => {
    const html = renderToString(
      <Textarea
        aria-label="Body"
        defaultValue={"a\r\nb"}
        error
        showCount
        maxLength={10}
        autoSize={{ minRows: 2, maxRows: 4 }}
      />,
    );
    expect(html).toContain('rows="2"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby="');
    expect(html).toContain("autoSize");
    expect(html).toContain("3 / 10");
  });

  it("renders a clear control only for a nonempty editable value", () => {
    const enabled = renderToString(<Textarea aria-label="Body" clearable defaultValue="Hello" />);
    expect(enabled).toContain('aria-label="Clear textarea"');
    const readOnly = renderToString(
      <Textarea aria-label="Body" clearable defaultValue="Hello" readOnly />,
    );
    expect(readOnly).not.toContain('aria-label="Clear textarea"');
  });
});
