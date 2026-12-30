---
trigger: model_decision
description: Conventions and invariants for the Button component and semantic theme tokens in @kreattix/react-ui.
---

# Button & Semantic Theme Color Conventions

- **Unmixed solid colors**: Keep `Button` `solid` variant backgrounds using the original semantic token (`var(--kx-btn-accent)`). Do not darken `success`/`warning` with `color-mix(..., black)`.
- **`textColor` contract** (`"default" | "auto" | "light" | "dark"`):
  - Omitted and explicit `"default"` use theme-fixed white in light mode and black in dark mode. Only `"auto"` adapts foreground for resting and hover/pressed backgrounds independently. Explicit light/dark force white/black. Fixed modes can reduce contrast; choose auto when accessible contrast is required.
  - Preserve original accent backgrounds; use computed luminance for custom colors and deterministic token-based CSS fallback for built-in palette before hydration.
  - Never make theme descendant selectors that can override a nearer nested provider; use inherited theme-scoped tokens.
  - Non-solid variants ignore textColor. All solid colors, including neutral, honor the selected textColor mode.
- **Non-solid variants**: Use the selected accent verbatim for text and inherited icons, including neutral (the theme muted-text accent). Outline and Dashed borders use that exact accent. Preserve each variant’s transparent or tinted background, existing hover treatment, dashed border and link underline. Exact bright accents can have insufficient contrast; choose a sufficiently contrasting accent when AA is required, never silently recolor.
- **Hover tokens**:
  - In `packages/ui/src/styles/tokens.css`, semantic colors (`primary`, `success`, `warning`, `danger`, `info`) use `-500` base, `-400` hover in light mode, and `-600` hover in dark mode.
  - `Button` solid hover mixes `--kx-btn-accent` with `--kx-hover-mix` (`black` in light, `white` in dark) at `--kx-hover-pct`.
- **Implementation**:
  - `useTheme()` exposes theme, colors and components; recompute contrast when these or relevant root props change.
  - Disabled/loading anchor destinations must be removed; retain link role and aria-disabled, suppress primary/auxiliary activation.
  - Keep shared attributes (`className`, `style`, `data-kx-button`, `data-loading`, `aria-busy`) in `sharedProps` across the `<a>` (`href`) and `<BaseButton>` render branches.
