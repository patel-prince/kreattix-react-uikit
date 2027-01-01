import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Switch } from "./index";

describe("Switch SSR", () => {
  it("renders a native accessible switch and checked form value", () => {
    const html = renderToString(
      <Switch
        label="Notifications"
        id="notify"
        defaultChecked
        name="notices"
        value="yes"
        required
      />,
    );
    expect(html).toContain("<button");
    expect(html).toContain('id="notify"');
    expect(html).toContain('role="switch"');
    expect(html).toContain('aria-checked="true"');
    expect(html).toContain('aria-required="true"');
    expect(html).toContain('name="notices"');
    expect(html).toContain('value="yes"');
    expect(html).toContain("Notifications");
  });
  it("serializes an explicitly unchecked value without an active checked state", () => {
    const html = renderToString(
      <Switch aria-label="Notifications" name="notices" uncheckedValue="no" />,
    );
    expect(html).toContain('aria-checked="false"');
    expect(html).toContain('aria-label="Notifications"');
    expect(html).toContain('value="no"');
  });
  it("renders the thin variant with the same single native control and form field", () => {
    const html = renderToString(
      <Switch variant="thin" size="lg" label="Slim" name="slim" defaultChecked />,
    );
    expect(html).toContain("variant-thin");
    expect(html.match(/role="switch"/g)).toHaveLength(1);
    expect(html.match(/name="slim"/g)).toHaveLength(1);
    expect(html).toContain('aria-checked="true"');
  });
});
