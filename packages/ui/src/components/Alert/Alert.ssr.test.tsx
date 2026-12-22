// @vitest-environment node
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Alert } from "./Alert";

describe("Alert on the server", () => {
  it("renders markup without a browser DOM", () => {
    const html = renderToString(
      <Alert color="success" closable closeLabel="Dismiss" title="Saved">
        All changes are stored.
      </Alert>,
    );

    expect(html).toContain('role="alert"');
    expect(html).toContain('aria-label="Dismiss"');
    expect(html).toContain('type="button"');
    expect(html).toContain("Saved");
    expect(html).toContain("All changes are stored.");
  });

  it("renders ErrorBoundary children without a browser DOM", () => {
    const html = renderToString(
      <Alert.ErrorBoundary
        onError={() => {}}
        fallback={({ error }) => <p>{error.message}</p>}
      >
        <p>Safe content</p>
      </Alert.ErrorBoundary>,
    );

    expect(html).toContain("Safe content");
    expect(html).not.toContain("role=\"alert\"");
  });
});
