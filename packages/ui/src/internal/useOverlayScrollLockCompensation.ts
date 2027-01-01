import { useEffect } from "react";

interface Monitor {
  users: number;
  dispose: () => void;
}

const monitors = new WeakMap<Document, Monitor>();

/**
 * Adapt Base UI's stable-gutter lock to a full-viewport overlay. The native
 * scroll lock remains owned by Base UI. Exchange the reserved inset gutter
 * for exactly equivalent root padding, so fixed backdrops can cover the full
 * viewport and normal document content retains its original layout width.
 * Restore on unlock; overlay scrollbars and both-edge gutters need no adaptation.
 */
function monitorDocument(doc: Document): Monitor {
  const html = doc.documentElement;
  const body = doc.body;
  const win = doc.defaultView;
  if (!win || !body) return { users: 0, dispose: () => {} };
  const variables = [
    "--kx-lock-gutter-left",
    "--kx-lock-gutter-right",
    "--kx-lock-padding-left",
    "--kx-lock-padding-right",
  ] as const;
  let active = false;
  let previousVariables: { name: string; value: string; priority: string }[] = [];

  function restore() {
    if (!active) return;
    active = false;
    html.removeAttribute("data-kx-overlay-scroll-lock");
    for (const { name, value, priority } of previousVariables) {
      if (value) html.style.setProperty(name, value, priority);
      else html.style.removeProperty(name);
    }
    previousVariables = [];
  }

  function sync() {
    // Base UI's modern inset-scrollbar path sets these inline styles. Do not
    // change overflow, touch behavior, focus trapping or the lock lifecycle.
    const locked =
      html.style.scrollbarGutter === "stable" &&
      (html.style.overflowY === "hidden" || body.style.overflowY === "hidden");
    if (!locked) {
      restore();
      return;
    }
    if (active) return;
    // Hidden native scrollbars expand clientWidth, but the stable gutter still reduces the root layout rectangle.
    const rect = html.getBoundingClientRect();
    const width = Math.max(0, win!.innerWidth - rect.width);
    if (!width) return;
    const style = win!.getComputedStyle(html);
    const left = rect.left > (parseFloat(style.marginLeft) || 0);
    previousVariables = variables.map((name) => ({
      name,
      value: html.style.getPropertyValue(name),
      priority: html.style.getPropertyPriority(name),
    }));
    active = true;
    html.style.setProperty(variables[0], left ? width + "px" : "0px");
    html.style.setProperty(variables[1], left ? "0px" : width + "px");
    html.style.setProperty(variables[2], (parseFloat(style.paddingLeft) || 0) + "px");
    html.style.setProperty(variables[3], (parseFloat(style.paddingRight) || 0) + "px");
    html.setAttribute("data-kx-overlay-scroll-lock", "");
  }

  const observer = new win.MutationObserver(sync);
  observer.observe(html, { attributes: true, attributeFilter: ["style"] });
  observer.observe(body, { attributes: true, attributeFilter: ["style"] });
  sync();
  return {
    users: 0,
    dispose() {
      observer.disconnect();
      restore();
    },
  };
}

export function useOverlayScrollLockCompensation(container?: HTMLElement | null) {
  useEffect(() => {
    const doc = container?.ownerDocument ?? document;
    let monitor = monitors.get(doc);
    if (!monitor) {
      monitor = monitorDocument(doc);
      monitors.set(doc, monitor);
    }
    monitor.users += 1;
    return () => {
      monitor.users -= 1;
      if (monitor.users === 0) {
        monitor.dispose();
        monitors.delete(doc);
      }
    };
  }, [container]);
}
