import { describe, expect, it } from "vitest";
import { hasRenderableNode } from "./react";

describe("hasRenderableNode", () => {
  it.each([undefined, null, false, true, ""])("ignores empty content %s", (node) => {
    expect(hasRenderableNode(node)).toBe(false);
  });
  it.each([0, 1, "OR"])("preserves rendered content %s", (node) => {
    expect(hasRenderableNode(node)).toBe(true);
  });
});
