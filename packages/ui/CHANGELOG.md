# @kreattix/react-ui

## Unreleased

### Accordion

- Forward Base UI props, HTML props and refs on Root, Item, Trigger and Panel.
- Pass `eventDetails` in `onValueChange` and support cancelling a change.
- Default `filled` to `true`.
- Add arrow key, Home and End focus movement between enabled triggers.
- Add horizontal orientation styles and reduced-motion support.
- Use lighter color tones in dark mode so colored items keep contrast.

### ThemeProvider

- Render portals inside the provider wrapper, so each provider keeps its own theme.

### Package

- Build each component as its own entry with subpath exports such as `@kreattix/react-ui/Accordion`.

## 0.1.0

- First release of the component set.
