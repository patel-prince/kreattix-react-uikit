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

### Alert

- Add `closeLabel` to set the close button `aria-label`, with `Close alert` as default.
- Wrap long words in the message and stop close button motion for reduced-motion users.
- Add docs examples for variants, closable use, action, custom icon and live regions.
- Add server render, axe, browser and visual tests.

### ThemeProvider

- Render portals inside the provider wrapper, so each provider keeps its own theme.

### Package

- Build each component as its own entry with subpath exports such as `@kreattix/react-ui/Accordion`.

## 0.1.0

- First release of the component set.
