import type { Ref, RefCallback } from "react";

/** Compose object and callback refs, including React 19 ref cleanup functions. */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  const uniqueRefs = [...new Set(refs.filter((ref) => ref != null))];
  return (node: T | null) => {
    const cleanups = uniqueRefs.map((ref) => {
      if (typeof ref === "function") {
        const cleanup = ref(node);
        return typeof cleanup === "function" ? cleanup : () => ref(null);
      }
      ref.current = node;
      return () => {
        ref.current = null;
      };
    });

    if (node !== null) {
      return () => {
        for (const cleanup of cleanups) cleanup?.();
      };
    }
  };
}
