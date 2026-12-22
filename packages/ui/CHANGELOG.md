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

### ThemeProvider

- Render portals inside the provider wrapper, so each provider keeps its own theme.

### Package

- Build each component as its own entry with subpath exports such as `@kreattix/react-ui/Accordion`.

## 0.1.0

- First release of the component set.
