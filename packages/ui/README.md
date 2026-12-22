# @kreattix/react-ui

React 19 UI components built on [Base UI](https://base-ui.com), CSS Modules and design tokens.

## Install

```bash
pnpm add @kreattix/react-ui
```

Use `react` and `react-dom` 19 or newer in your app.

## Use

Import the styles once at your app entry:

```tsx
import "@kreattix/react-ui/styles.css";
import { ThemeProvider, Accordion } from "@kreattix/react-ui";

export function App() {
  return (
    <ThemeProvider theme="light">
      <Accordion defaultValue={["item-1"]}>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Question</Accordion.Trigger>
          <Accordion.Panel>Answer</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </ThemeProvider>
  );
}
```

Each component also has its own subpath export:

```tsx
import { Accordion } from "@kreattix/react-ui/Accordion";
```

Import `@kreattix/react-ui/styles.css` as well when you use subpath imports.

## Scripts

Run these in `packages/ui`:

- `pnpm build`: build ESM, CJS, type files and `dist/react-ui.css`.
- `pnpm test`: run all unit tests with Vitest.
- `pnpm lint`: run the TypeScript check.

Browser tests and visual tests need Playwright and the docs app. Run them from the repo root:

- `pnpm test:e2e`: Chromium keyboard and axe accessibility checks for Accordion and Alert.
- `pnpm test:visual`: screenshot checks for Accordion and Alert in light, dark and focus states.
- `pnpm test:visual --update-snapshots`: record new screenshot baselines. Baselines depend on the OS and fonts; record them on the OS your team uses for visual checks.

## Versioning

The package uses semantic versioning and [Changesets](https://github.com/changesets/changesets).

1. Run `pnpm changeset` from the repo root and pick the packages and bump type.
2. Commit the generated file in `.changeset`.
3. Run `pnpm version-packages` to update versions and `CHANGELOG.md`.

## License

Private package. License terms are not set yet.
