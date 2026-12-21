---
"@kreattix/react-ui": minor
---

Prepare Accordion for production:

- Forward Base UI props, HTML props and refs on all parts.
- Pass event details in `onValueChange` and support cancelling a change.
- Move focus with arrow keys, Home and End between enabled triggers.
- Add horizontal orientation styles and reduced-motion support.
- Use lighter color tones on dark surfaces for contrast.
- Render portals inside each provider wrapper so two themes can share a page.
- Add per-component subpath exports such as `@kreattix/react-ui/Accordion`.
- Add keyboard, axe, server render, browser and visual tests, plus CI and docs.
