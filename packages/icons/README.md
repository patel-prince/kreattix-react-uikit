# @kreattix/icons

Original Kreattix SVG icons for React 19. Version 0.1.0 includes **370 icon concepts and 1,765 named variants** across 17 categories. The library uses a consistent 24 × 24 design grid and offers Outline, Filled and Duotone designs with Rounded and Sharp geometry where each treatment is meaningful.

This is an independent React package: it does not require the Kreattix UI kit, stylesheets, an icon font or another icon runtime. React 19 is the peer dependency.

## Installation

In a React 19 project:

```sh
npm install @kreattix/icons
# or
pnpm add @kreattix/icons
```

## Usage

Import individual named exports. No CSS import is required.

```tsx
import { Tick, CircleCheckFilled, MailDuotoneSharp } from "@kreattix/icons";

export function Example() {
  return (
    <div>
      <Tick size={20} />
      <CircleCheckFilled size={24} color="#2563eb" title="Complete" />
      <MailDuotoneSharp size={24} strokeWidth={2} aria-label="Mail" />
    </div>
  );
}
```

Icons inherit the surrounding text color by default via `currentColor`, so they work with both light and dark themes. Duotone uses the same color for its 100% outline and 16% tinted area; it does not require a second color.

### Variants

Variants are separate named exports, not a `style` or `shape` selection prop. For example, `CircleCheck` is the Rounded Outline default, with `CircleCheckSharp`, `CircleCheckFilled`, `CircleCheckFilledSharp`, `CircleCheckDuotone`, and `CircleCheckDuotoneSharp` also available. An open-line icon such as `Tick` has only the relevant variants.

The root entry exports icons and TypeScript types. Use the separate catalog entry when you need the concept and variant metadata:

```ts
import { iconCatalog } from "@kreattix/icons/catalog";

console.log(iconCatalog.length); // 370
```

The catalog includes available exports, styles, shapes, category, search tags, and reasons for unavailable variant combinations. Importing an individual icon does not load the catalog. ESM bundlers can tree-shake unused icon modules; CommonJS and server-side rendering are also supported.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| string` | `24` | Sets both SVG width and height. Positive numbers are pixel sizes; CSS size strings are accepted. |
| `color` | `string` | `"currentColor"` | Icon paint color. Inherits the surrounding color by default. |
| `strokeWidth` | `number` | `1.5` | Outline and Duotone only; supported range is 1–3 units. Invalid values fall back to 1.5. Filled icons do not expose this prop. |
| `title` | `string` | none | Accessible SVG title; supplies an accessible name when no ARIA label is provided. |
| `aria-label` / `aria-labelledby` | `string` | none | Accessible name or label reference for meaningful icons. |
| `aria-hidden` | `boolean \| "true" \| "false"` | automatic | Unnamed icons are decorative and hidden from assistive technology by default. |
| `className`, `style` | standard React SVG props | none | CSS class and styles. Other supported native SVG props are accepted, but protected geometry and paint attributes are controlled by the icon. |

Public types: `IconProps` (Outline/Duotone), `FilledIconProps` (Filled), and `IconCommonProps`.

For an icon that labels an action, put the accessible name on the interactive control. For example:

```tsx
import { Mail } from "@kreattix/icons";

<button aria-label="Open mail">
  <Mail size={20} />
</button>
```

## Development and release scope

The canonical masters are in `svg/<concept-id>/`; `catalog.json` records metadata and available variants. These SVGs and the generated distribution are included in the published package. The repository's design-guideline and catalog pages are available in its local documentation app (routes `/icon-guidelines` and `/icons`). This initial 0.x release has been reviewed against the design guidelines and tested for SVG bounds, exports, React rendering, and accessibility. Optical refinements can continue in later releases; not every concept has every variant.

Repository: [patel-prince/kreattix-react-uikit](https://github.com/patel-prince/kreattix-react-uikit)

For contributors working in the repository:

```sh
pnpm --filter @kreattix/icons generate
pnpm --filter @kreattix/icons validate
pnpm --filter @kreattix/icons test
pnpm --filter @kreattix/icons lint
pnpm --filter @kreattix/icons build
```

Generated icon modules are not edited manually.

## License

MIT. Copyright (c) 2026 P. Patel. See [LICENSE](./LICENSE).
