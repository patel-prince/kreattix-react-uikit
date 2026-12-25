import type { ReactNode } from "react";

/** Treat zero as content; nullish values, booleans and empty strings render nothing. */
export function hasRenderableNode(node: ReactNode): boolean {
  return node !== undefined && node !== null && typeof node !== "boolean" && node !== "";
}
