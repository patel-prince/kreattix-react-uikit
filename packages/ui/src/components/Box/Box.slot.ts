import type { CSSProperties, Ref } from "react";

export interface BoxChildProps {
  className?: string;
  style?: CSSProperties;
  ref?: Ref<unknown>;
  [key: string]: unknown;
}

/** Child events run first; a prevented default cancels the Box handler. */
export function mergeChildEvents(childProps: BoxChildProps, parentProps: Record<string, unknown>) {
  const result = { ...parentProps };
  for (const [key, parent] of Object.entries(parentProps)) {
    const child = childProps[key];
    if (!/^on[A-Z]/.test(key) || typeof child !== "function" || typeof parent !== "function")
      continue;
    result[key] = (...args: unknown[]) => {
      child(...args);
      const event = args[0];
      if (
        !event ||
        typeof event !== "object" ||
        !("defaultPrevented" in event) ||
        !event.defaultPrevented
      ) {
        parent(...args);
      }
    };
  }
  return result;
}
