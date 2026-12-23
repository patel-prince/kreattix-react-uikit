# @kreattix/react-ui

## Unreleased

### Accordion

- Forward Base UI props, HTML props and refs on Root, Item, Trigger and Panel.
- Pass `eventDetails` in `onValueChange` and support cancelling a change.
- Default `filled` to `true`.
- Add arrow key, Home and End focus movement between enabled triggers.
- Add horizontal orientation styles and reduced-motion support.
- Use lighter color tones in dark mode so colored items keep contrast.
- Add `clickArea` (`trigger`, `header`, `icon`, `none`) on the root and on each trigger.
- Add `iconPosition` (`start` or `end`) and per-trigger `hideIcon`.
- Add `extra` content for the header, outside the trigger button.
- Add `dir` and RTL support for layout, borders, icon side and horizontal arrow keys.
- Let trigger `icon` take a function that gets `{ open, disabled }`.
- Add `destroyOnHidden` (default `true`) and `forceRender` on the root and on each panel.
- Add `classNames` and `styles` for the parts `root`, `item`, `header`, `trigger`, `content`, `icon`, `extra`, `panel` and `panelContent`.

### Alert

- Add `default` and `primary` colors. `default` uses only a light gray shade in light mode and a dark gray shade in dark mode. `primary` uses the theme primary color.
- Solid alerts pick black or white text and icon from the final background color, so light custom theme colors keep contrast. `ThemeProvider` now puts `colors` in its context.
- Add `closeLabel` to set the close button `aria-label`, with `Close alert` as default.
- Let `closable` take an object with `closeIcon`, `closeLabel`, `disabled`, `onClose` and `afterClose`.
- Add `afterClose`, which runs when the Alert is removed after a close click or an auto-dismiss.
- Add `autoDismiss` (milliseconds) and `onDismiss`. The timer pauses on hover, on focus inside the alert, and while the tab is hidden. It does not start for reduced motion.
- Add `banner` mode: full width, no side borders, no radius and warning color by default.
- Add `classNames` and `styles` for the parts `root`, `icon`, `content`, `title`, `description`, `action` and `close`.
- Add `Alert.ErrorBoundary` with a custom `fallback`, `onError` and `resetKeys` reset.
- Add per-color Alert icons in `ThemeProvider` with `components.Alert.icons`.
- Wrap long words in the message and stop close button motion for reduced-motion users.
- Add docs examples for variants, closable use, action, custom icon and live regions.
- Add server render, axe, browser and visual tests.

### Badge

- Add `count` to show a number or content, with `max` (default `99`) to cap numbers as `max+` and `showZero` to show `0`. Whole-number counts scroll each digit when the value changes; the motion stops for reduced motion.
- Wrap children and place the indicator at a corner with `anchorOrigin` (`top` or `bottom`, `left` or `right`) and `offset`.
- Show a small corner dot on an element child with `dot`, and let `count` without children render a standalone count badge.
- Add `invisible` to hide the indicator and keep the content.
- Add standalone `status` (`success`, `processing`, `default`, `error`, `warning`) with a dot, optional text, and a pulse for `processing` that stops for reduced motion.
- Add `Badge.Ribbon` with `text`, `color`, `placement` (`start` or `end`), `size`, `classNames` and `styles`. The ribbon sits 8px from the top and reaches 8px past the side by default, like Ant Design.
- Add `classNames` and `styles` for the parts `root`, `anchor`, `indicator`, `dot` and `status`.
- Keep text contrast in light and dark mode for every variant and color, and support forced colors.
- Add unit, server render and browser tests, plus docs examples.

### Avatar

- Add `srcSet`, `sizes`, `crossOrigin`, `referrerPolicy`, `draggable` and `loading` for the image.
- Add `onError`. It runs on an image load error. Return `false` to keep the image and skip the fallback.
- Add `icon` and `children` as fallback content. The order is `fallback`, `icon`, `children`, initials, then the default user icon.
- Add `shape` (`circle` or `square`). An explicit `radius` wins over `shape`.
- Let `size` take a number of pixels or a responsive object with `xs`, `sm`, `md`, `lg` and `xl` values.
- Add `classNames` and `styles` for the parts `root`, `image`, `fallback` and `status`.
- Show the root with `role="img"` and an accessible name while the fallback shows, including after an image error.
- Let `Avatar.Group` `max` take an object with `count`, `style`, `className` and `render`.
- Let `Avatar.Group` pass `size`, `radius` and `shape` to child avatars, and add `spacing`, `dir`, `classNames` and `styles`.
- Give the `Avatar.Group` overflow avatar the group radius, shape, or the `ThemeProvider` default radius.
- Use logical `inset-inline-end` for the status dot and logical margin for group overlap, so RTL works.
- Add `components.Avatar.fallbackIcon` in `ThemeProvider`.
- Add unit, server render and browser tests, plus docs examples.

### Box

- Add `borderColor` tokens (`primary`, `success`, `warning`, `danger`, `info`, `text`, `transparent`) and `borderStyle` (`solid`, `dashed`, `dotted`, `none`) for every border side.
- Add `borderStart` and `borderEnd` logical borders, so they flip side in RTL.
- Let `top`, `right`, `bottom` and `left` take `"auto"`, add `inset={0}`, and let `zIndex` take `"auto"`.
- Add `cursor` and `textAlign` props, and the `color="inverse"` token.
- Give `bg="primary"` the inverse text color by default, and use contrast-safe color mixes for the other `color` tokens in light and dark mode.
- Add `visuallyHidden` to hide content on screen but keep it for screen readers.
- Add `data-kx-box` on the root element.
- Forward the ref on normal render and merge the Box ref with the child ref for `asChild`.
- Add unit, server render and browser tests, plus docs examples.

### Button

- Add `soft`, `dashed` and `link` variants, and `shape` (`default`, `round`, `circle`).
- Add a `danger` shortcut for `color="danger"`.
- Let `loading` take an object with `delay`, `icon` and `text`. The button disables at once and shows the spinner after the delay.
- Add `href`, `target`, `rel`, `download` and `referrerPolicy`. With `href`, Button renders a link and keeps button styles. Disabled and loading links get `aria-disabled`, leave the tab order, and do not navigate. Links with `target="_blank"` get `rel="noopener noreferrer"` by default.
- Pick a readable foreground for solid buttons from the final background color, so light theme colors keep contrast. Outline, ghost, soft, dashed and link colors use contrast-safe mixes.
- Solid `success` and `warning` buttons use a darker shade of the theme color, so white text gets AA contrast or better. The contrast rule still picks the text color.
- Add `textColor` (`auto`, `light` or `dark`) to force white or black text on solid buttons. The default `auto` keeps the contrast rule.
- Add `classNames` and `styles` for the parts `root`, `icon`, `spinner`, `loadingIcon` and `loadingText`.
- Add 13 preset colors: `blue`, `purple`, `cyan`, `green`, `magenta`, `pink`, `red`, `orange`, `yellow`, `volcano`, `geekblue`, `lime` and `gold`. They work with every variant and keep contrast in light and dark mode.
- Add `block` as an alias for `fullWidth`.
- Add `autoInsertSpace` (default `true`) to insert a space between two Chinese characters on bordered buttons.
- Add a click ripple (`ripple`, default `true`) with a `ripple` part in `classNames` and `styles`. The ripple stops for reduced motion, and when the button is disabled or a link variant.
- Add `data-kx-button` and `data-loading` on the root element.
- Move the shared color contrast helpers to `utils/color`.
- Add unit, server render and browser tests, plus docs examples.

### ButtonGroup

- Add `shape` and `disabled` to pass to child Button and IconButton elements.
- Add `block` as a shortcut for `fullWidth`.
- Add `classNames` and `styles` for the part `root`.
- Forward HTML props and the ref to the root element, and add `data-kx-buttongroup`, `data-orientation` and `data-attached`.
- Use logical borders and corners for attached groups, so RTL keeps the correct shape.
- Remove the extra wrapper element around the group when it passes props to its children.
- Add `ButtonGroup.Split` for the Material split button pattern: a main action and a trailing `trigger` with a 1px gap between them. The inner corners at the connection point use half of the button radius.
- Let `ThemeProvider` `components.ButtonGroup.defaultProps` take any ButtonGroup prop.
- Add `shape` and `disabled` to the `IconButton` defaults in `ThemeProvider`.
- Add unit, server render and browser tests, plus docs examples.

### Card

- Add `cover` to show media at the top of the card. It takes a URL string, a `Card.Cover` element or any node. Add `Card.Cover` (alias `Card.Media`) with `src`, `alt`, `srcSet`, `sizes` and `objectPosition` in a 16:9 frame.
- Add `actions` to show a row of actions at the bottom of the card, and `Card.Actions` for a custom action row.
- Add `Card.Header` props `title`, `subtitle`, `avatar` and `extra`, like Ant Design and Material card headers.
- Add `Card.Meta` with `avatar`, `title` and `description`, like Ant Design `Card.Meta`.
- Add `loading` and `loadingRows` to show a skeleton in place of the content. The card sets `aria-busy` and `data-loading` while it loads, and the skeleton stops for reduced motion.
- Add `tabs` (and Ant Design alias `tabList`) with `activeTabKey`, `defaultActiveTabKey`, `onTabChange`, `tabBarExtraContent` and `tabsLabel`. Tabs render with `role="tablist"`, `role="tab"` buttons, roving focus, arrow key, Home and End movement, and a `role="tabpanel"` panel. Tab items take `key`, `tab` (or `label`), `content` and `disabled`.
- Add `Card.Grid` with `span` (1 to 12) for grid cells inside the card body.
- Add `size` (`small`, `medium`, `large`) with padding 12px, 16px and 24px. An explicit `padding` wins over `size`.
- Add `title`, `subtitle` and `extra` shortcuts on Card. They build a header when the card has no `Card.Header` child.
- Add `hoverable` to `Card.Grid`, with `true` as the default.
- Let `tabBarExtraContent` take `{ left, right }` for content on both sides of the tabs, and add `tabBarGutter` for the space between tabs.
- Add `data-kx-card-tab-extra` on tab extras and `data-size` on the root.
- Add `Card.Content` as an alias for `Card.Body`.
- Add `classNames` and `styles` for the parts `root`, `header`, `body`, `footer`, `cover`, `actions`, `meta`, `grid`, `title`, `subtitle`, `description`, `extra`, `avatar` and `skeleton`.
- Add `data-kx-card`, `data-variant`, and part markers for header, body, footer, actions, meta, cover, grid and skeleton. Forward HTML props and the ref to the root.
- Use logical CSS sides for header, actions, grid and borders, so RTL keeps the correct layout. Add a focus-within lift for `hoverable` cards.
- Add unit, server render and browser tests, plus docs examples.

### ThemeProvider

- Use the 500 scale shades for the theme colors `primary`, `success`, `warning`, `danger` and `info` in light and dark mode. The hover shades use the 400 scale.
- Render portals inside the provider wrapper, so each provider keeps its own theme.
- Add `ComponentDefaultsProvider`, which adds component defaults for a subtree without a wrapper element.

### Package

- Build each component as its own entry with subpath exports such as `@kreattix/react-ui/Accordion`.

## 0.1.0

- First release of the component set.
