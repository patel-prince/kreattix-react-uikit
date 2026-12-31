---
trigger: model_decision
description: Conventions and invariants for the Button component and semantic theme tokens in @kreattix/react-ui.
---

# Button & Semantic Theme Color Conventions

- **Unmixed solid colors**: Keep `Button` `solid` variant backgrounds using the original semantic token (`var(--kx-btn-accent)`). Do not darken `success`/`warning` with `color-mix(..., black)`.
- **`textColor` contract** (`"default" | "auto" | "light" | "dark"`):
  - Omitted and explicit `"default"` use theme-fixed white in light mode and black in dark mode. Only `"auto"` chooses black or white by contrast against the resting background, then retains that foreground during hover and press. Explicit light/dark force white/black. Fixed modes can reduce contrast; choose auto when accessible contrast is required.
  - Preserve original accent backgrounds; use computed luminance for custom colors and deterministic token-based CSS fallback for built-in palette before hydration. Auto decodes supported CSS colors through browser canvas when necessary, compositing alpha over a known solid ancestor backdrop. For gradients, images, blends or unknown backdrops use an explicit foreground and verify contrast.
  - Never make theme descendant selectors that can override a nearer nested provider; use inherited theme-scoped tokens.
  - Non-solid variants ignore textColor. All solid colors, including neutral, honor the selected textColor mode.
- **Inverse color**: A semantic accent (not a paint variant), black in light themes and white in dark themes, usable in all six paint variants. Solid default text is opposite; non-solid text/icons and Outline/Dashed borders use the exact accent. Preserve structural tint/hover behavior. Existing ThemeProvider surface-token isolation issue: a nested light provider under a dark provider can inherit dark surface variables; track separately in ThemeProvider review instead of changing the inverse accent.
- **Non-solid variants**: Use the selected accent verbatim for text and inherited icons, including neutral (the theme muted-text accent). Outline and Dashed borders use that exact accent. Preserve each variant’s transparent or tinted background, existing hover treatment, dashed border and link underline. Exact bright accents can have insufficient contrast; choose a sufficiently contrasting accent when AA is required, never silently recolor.
- **Hover tokens**:
  - In `packages/ui/src/styles/tokens.css`, semantic colors (`primary`, `success`, `warning`, `danger`, `info`) use `-500` base, `-400` hover in light mode, and `-600` hover in dark mode.
  - `Button` solid hover uses the theme-scoped hover mix (black in light, white in dark). For auto contrast, keep ordinary hover paint when the resting foreground meets 4.5:1; otherwise mix the resting paint 90% with white for black text or black for white text in OKLCH. If that still fails, retain the resting paint. Use the resulting override for both hover and press.
- **Pressed state**: Do not add an inset border or box-shadow while pressed. Keep existing hover/active background feedback, ripple behavior and visible keyboard focus. This applies to Button, IconButton and grouped controls.
- **Implementation**:
  - `useTheme()` exposes theme, colors and components; recompute contrast when these or relevant root props change.
  - Disabled/loading anchor destinations must be removed; retain link role and aria-disabled, suppress primary/auxiliary activation. Links use native React anchor events and refs (ButtonLinkProps); do not expose Base UI-only props or form attributes on the anchor.
  - Keep only shared data/ARIA attributes (`data-kx-button`, `data-loading`, `aria-busy`) in `sharedProps`. Reuse class/style resolvers: resolve concrete values for native anchors and preserve state callbacks where needed for `<BaseButton>`.
  - Shared Spinner: preserve the xs default (14px at scale 1), currentColor and reduced-motion behavior. Button-specific spinner width/height styles apply to the wrapper and the SVG fills it; leave standalone Spinner styling independent.
