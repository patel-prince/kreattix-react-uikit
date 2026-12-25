import type { Page } from "@playwright/test";

/** Scan the settled appearance, not a transient color during CSS transitions. */
export async function waitForVisualSettled(page: Page, selector: string) {
  await page
    .locator(selector)
    .first()
    .evaluate(async (root) => {
      const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      // Flush initial style calculation and allow layout effects to start transitions.
      await frame();
      await frame();
      const transitions = new Set<Animation>();
      const add = (animations: Animation[]) => {
        for (const animation of animations) {
          if (animation instanceof CSSTransition) transitions.add(animation);
        }
      };
      add(root.getAnimations({ subtree: true }));
      for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
        add(ancestor.getAnimations());
      }
      await Promise.allSettled([...transitions].map((animation) => animation.finished));
      await frame();
    });
}
