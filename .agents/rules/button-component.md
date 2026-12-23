---
trigger: model_decision
description: Conventions and invariants for the Button component and semantic theme tokens in @kreattix/react-ui.
---

# Button & Semantic Theme Color Conventions

- **Unmixed solid colors**: Keep `Button` `solid` variant backgrounds using the original semantic token (`var(--kx-btn-accent)`). Do not darken `success`/`warning` with `color-mix(..., black)`.
- **`textColor` contract** (`"default" | "auto" | "light" | "dark"`):
  - Default is `"default"`. It uses `--kx-btn-on: var(--kx-surface)` so solid button text automatically follows the nearest `[data-theme]` ancestor (including light previews nested inside dark pages).
  - Do **not** add `:global([data-theme="dark"]) .button` overrides for `--kx-btn-on` or hardcode `--kx-btn-on: #ffffff` on preset colors (`.color-blue`, etc.).
  - `"auto"` computes foreground contrast from `backgroundColor` luminance. `"light"` / `"dark"` force inline `#ffffff` / `#000000` on solid buttons only.
- **Hover tokens**:
  - In `packages/ui/src/styles/tokens.css`, semantic colors (`primary`, `success`, `warning`, `danger`, `info`) use `-500` base, `-400` hover in light mode, and `-600` hover in dark mode.
  - `Button` solid hover mixes `--kx-btn-accent` with `--kx-hover-mix` (`black` in light, `white` in dark) at `--kx-hover-pct`.
- **Implementation**:
  - `useTheme()` only exposes `{ theme, components }` (never destructure `colors`).
  - Keep shared attributes (`className`, `style`, `data-kx-button`, `data-loading`, `aria-busy`) in `sharedProps` across the `<a>` (`href`) and `<BaseButton>` render branches.
