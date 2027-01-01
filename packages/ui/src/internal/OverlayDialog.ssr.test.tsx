import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Modal } from "../components/Modal";
import { Drawer } from "../components/Drawer";
import { Button } from "../components/Button";

describe.each([Modal, Drawer])("Overlay SSR", (Overlay) => {
  it("renders the trigger on the server without rendering a closed portal", () => {
    const markup = renderToString(
      <Overlay trigger={<Button>Open overlay</Button>} title="Portal title">
        Portal content
      </Overlay>,
    );
    expect(markup).toContain("Open overlay");
    expect(markup).toContain('aria-haspopup="dialog"');
    expect(markup).not.toContain("Portal content");
  });
  it("renders safely when initially open and kept mounted", () => {
    expect(() =>
      renderToString(
        <Overlay defaultOpen keepMounted title="Portal title">
          Portal content
        </Overlay>,
      ),
    ).not.toThrow();
  });
});
