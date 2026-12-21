// @vitest-environment node
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Accordion } from "./Accordion";

describe("Accordion on the server", () => {
  it("renders markup without a browser DOM", () => {
    const html = renderToString(
      <Accordion defaultValue={["a"]}>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>Section B</Accordion.Trigger>
          <Accordion.Panel>Content B</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );

    expect(html).toContain("Section A");
    expect(html).toContain("aria-expanded=\"true\"");
    expect(html).toContain("Content A");
  });
});
