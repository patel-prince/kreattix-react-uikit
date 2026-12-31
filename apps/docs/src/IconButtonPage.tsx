import {
  Delete,
  Download,
  Loader,
  Plus,
  Refresh,
  Rotate,
  Save,
  Search,
  Settings,
  Star,
  Tick,
} from "@kreattix/icons";
import {
  Box,
  ComponentDefaultsProvider,
  Flex,
  IconButton,
  Stack,
  type ButtonColor,
  type ButtonRadius,
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
  type IconButtonProps,
} from "@kreattix/react-ui";
import type { MouseEvent } from "react";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost", "soft", "dashed", "link"];
const COLORS: ButtonColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
  "inverse",
];
const PRESET_COLORS: ButtonColor[] = [
  "red",
  "volcano",
  "orange",
  "amber",
  "gold",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "geekblue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "magenta",
  "pink",
  "rose",
];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];
const SHAPES: ButtonShape[] = ["default", "round", "circle"];

const ICONS = { Star, Plus, Save, Delete, Download, Tick, Search, Settings, Refresh } as const;
const LOADING_ICONS = { Loader, Rotate, Refresh } as const;
type IconName = keyof typeof ICONS;
type LoadingIconName = keyof typeof LOADING_ICONS;

const DEFAULTS: PlaygroundState = { icon: "Star", "aria-label": "Favorite" };

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "color", options: [...COLORS, ...PRESET_COLORS] },
      { key: "textColor", options: ["default", "auto", "light", "dark"] },
      { key: "danger", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Size & shape",
    fields: [
      { key: "size", options: SIZES },
      { key: "radius", options: RADII },
      { key: "shape", options: SHAPES },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Icon & name",
    fields: [
      { key: "icon", options: Object.keys(ICONS) },
      { key: "aria-label", text: true, placeholder: "Accessible name" },
      { key: "title", text: true, placeholder: "Optional native tooltip" },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Loading & interaction",
    fields: [
      { key: "loading", options: [true, false] },
      { key: "loadingDelay", numeric: true },
      { key: "loadingIcon", options: Object.keys(LOADING_ICONS) },
      { key: "disabled", options: [true, false] },
      { key: "ripple", options: [true, false] },
      { key: "focusableWhenDisabled", options: [true, false] },
      { key: "aria-pressed", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Link & native props",
    fields: [
      { key: "href", text: true, placeholder: "/docs" },
      { key: "target", options: ["_self", "_blank", "_parent", "_top"] },
      { key: "rel", text: true, placeholder: "noopener noreferrer" },
      { key: "download", text: true },
      {
        key: "referrerPolicy",
        options: [
          "no-referrer",
          "origin",
          "strict-origin",
          "strict-origin-when-cross-origin",
          "same-origin",
        ],
      },
      { key: "type", options: ["button", "submit", "reset"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

const PROPS: readonly PropRow[] = [
  [
    "icon",
    "ReactNode",
    "Required",
    "Decorative icon that conveys the action visually. Use Kreattix icons or another React node.",
  ],
  [
    "aria-label",
    "string",
    "Required",
    "Accessible name describing the action; keep it meaningful even when the icon is loading.",
  ],
  [
    "variant",
    "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
    "'solid'",
    "Paint treatment, independent of the selected color.",
  ],
  [
    "color",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverse' | 21 preset colors",
    "'primary'",
    "Semantic or palette accent. Inverse follows the theme.",
  ],
  [
    "textColor",
    "'default' | 'auto' | 'light' | 'dark'",
    "'default'",
    "Solid foreground: white in light mode, black in dark mode; auto chooses a readable foreground and keeps it on hover/press. Light/dark force white/black. Non-solid variants ignore this prop.",
  ],
  ["danger", "boolean", "false", "Shortcut for the danger accent."],
  [
    "size",
    "'sm' | 'md' | 'lg'",
    "'md'",
    "Square control sizes: 32/38/44px at default theme scale.",
  ],
  [
    "radius",
    "'none' | 'sm' | 'md' | 'lg' | 'full'",
    "'md'",
    "Corner radius; theme override applies when unset.",
  ],
  [
    "shape",
    "'default' | 'round' | 'circle'",
    "'default'",
    "Default square, rounded or circular icon-only control.",
  ],
  [
    "loading",
    "boolean | { delay?, icon? }",
    "false",
    "Disables immediately. Optional delay before showing a custom or shared loading indicator.",
  ],
  [
    "loadingIcon",
    "ReactNode",
    "Spinner (ring, xs)",
    "Optional custom indicator; otherwise uses the shared Spinner in the current icon foreground color.",
  ],
  ["disabled", "boolean", "false", "Prevent activation."],
  ["ripple", "boolean", "true", "Click feedback; respects reduced motion."],
  [
    "focusableWhenDisabled",
    "boolean",
    "false",
    "Keep a disabled control keyboard focusable where appropriate.",
  ],
  [
    "classNames",
    "Partial<Record<ButtonPart, string>>",
    "Unset",
    "Classes for inherited parts: root, icon, spinner, loadingIcon and ripple.",
  ],
  [
    "styles",
    "Partial<Record<ButtonPart, CSSProperties>>",
    "Unset",
    "Styles for inherited parts; loading indicator wrapper dimensions can be customized.",
  ],
  ["href", "string", "Unset", "Render as a native link; disabled/loading removes the destination."],
  ["target", "string", "Unset", "Native anchor browsing context, used with href."],
  [
    "rel",
    "string",
    "noopener noreferrer for _blank",
    "Native anchor relationship; explicit value overrides the safe default.",
  ],
  ["download", "string", "Unset", "Suggested download filename, used with href."],
  ["referrerPolicy", "ReferrerPolicy", "Unset", "Referrer information policy for a link."],
  [
    "type",
    "'button' | 'submit' | 'reset'",
    "'button'",
    "Native button form behavior; ignored when rendering as a link.",
  ],
  [
    "className",
    "string | (state) => string",
    "Unset",
    "Additional root class, optionally derived from disabled state.",
  ],
  [
    "style",
    "CSSProperties | (state) => CSSProperties",
    "Unset",
    "Root style, optionally derived from disabled state.",
  ],
  [
    "ref",
    "Ref<HTMLButtonElement> | Ref<HTMLAnchorElement>",
    "Unset",
    "Access the native button, or anchor when href is present.",
  ],
  [
    "aria-pressed",
    "boolean | 'mixed'",
    "Unset",
    "Expose toggle state when the IconButton represents a toggle action.",
  ],
  ["title", "string", "Unset", "Optional native tooltip; not a replacement for aria-label."],
];

function resolveExample(state: PlaygroundState) {
  const { icon, "aria-label": ariaLabel, loading, loadingDelay, loadingIcon, ...selected } = state;
  const iconName = typeof icon === "string" && icon in ICONS ? (icon as IconName) : "Star";
  const Icon = ICONS[iconName];
  const label = typeof ariaLabel === "string" && ariaLabel.trim() ? ariaLabel : "Action";
  const loaderName =
    typeof loadingIcon === "string" && loadingIcon in LOADING_ICONS
      ? (loadingIcon as LoadingIconName)
      : undefined;
  const LoadingIcon = loaderName ? LOADING_ICONS[loaderName] : undefined;
  const base: PlaygroundState = { ...selected };
  if (base.href) delete base.type;
  else {
    delete base.target;
    delete base.rel;
    delete base.download;
    delete base.referrerPolicy;
  }
  const delay =
    loading === true && typeof loadingDelay === "number" && loadingDelay > 0
      ? loadingDelay
      : undefined;
  const iconButtonProps = {
    ...base,
    icon: <Icon />,
    "aria-label": label,
    ...(loading !== undefined ? { loading: delay !== undefined ? { delay } : loading } : {}),
    ...(LoadingIcon ? { loadingIcon: <LoadingIcon /> } : {}),
  } as IconButtonProps;

  const attributes = [
    "icon={<" + iconName + " />}",
    jsxProps({ "aria-label": label }),
    jsxProps(base),
  ];
  if (delay !== undefined) attributes.push("loading={{ delay: " + delay + " }}");
  else if (loading !== undefined) attributes.push(jsxProps({ loading }));
  if (loaderName) attributes.push("loadingIcon={<" + loaderName + " />}");
  const jsx = "<IconButton " + attributes.filter(Boolean).join(" ") + " />";
  return { iconButtonProps, jsx, icons: [iconName, ...(loaderName ? [loaderName] : [])] };
}

function exampleCode(states: readonly PlaygroundState[]) {
  const examples = states.map(resolveExample);
  const imports = [...new Set(examples.flatMap((example) => example.icons))];
  return [
    'import { IconButton } from "@kreattix/react-ui";',
    "import { " + imports.join(", ") + ' } from "@kreattix/icons";',
    "",
    ...examples.map((example) => example.jsx),
  ].join("\n");
}

function IconButtonPlayground() {
  return (
    <LayoutPlayground
      name="IconButton"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Only the required icon and accessible name are set initially. Choose optional props to see their actual effects and copy exact JSX. Loading delay applies when loading is enabled. Native link previews do not navigate."
      renderPreview={(state) => {
        const { iconButtonProps } = resolveExample(state);
        return (
          <Flex w="full" align="center" justify="center" style={{ minHeight: "100%" }}>
            <IconButton
              {...iconButtonProps}
              onClick={(event: MouseEvent<HTMLElement>) => event.preventDefault()}
              onAuxClick={(event: MouseEvent<HTMLElement>) => event.preventDefault()}
              data-testid="iconbutton-playground-preview"
            />
          </Flex>
        );
      }}
      formatCode={(_, __, state) => exampleCode([state])}
    />
  );
}

type Example = { label: string; state: PlaygroundState };

function examplesFor(
  prop: string,
  values: readonly (string | boolean)[],
  icon: IconName,
): Example[] {
  return values.map((value) => ({
    label: String(value),
    state: { icon, "aria-label": prop + " " + String(value), [prop]: value },
  }));
}

function ExampleGallery({
  title,
  label,
  description,
  kind,
  examples,
}: {
  title: string;
  label: string;
  description?: string;
  kind: string;
  examples: readonly Example[];
}) {
  return (
    <section data-kx-iconbutton-gallery={kind} {...{ ["data-kx-iconbutton-" + kind]: "" }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard label={label} description={description}>
        <Flex gap={4} align="start" wrap="wrap">
          {examples.map((example) => (
            <Stack key={example.label} gap={1} align="center" style={{ minWidth: 64 }}>
              <IconButton
                {...resolveExample(example.state).iconButtonProps}
                data-demo={example.label}
              />
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                {example.label}
              </Box>
            </Stack>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode code={exampleCode(examples.map((example) => example.state))} />
    </section>
  );
}

export function IconButtonPage() {
  // Counter the docs app's global auto foreground defaults without changing other pages.
  return (
    <ComponentDefaultsProvider
      components={{
        Button: { defaultProps: { textColor: "default" } },
        IconButton: { defaultProps: { textColor: "default" } },
      }}
    >
      <Stack gap={8}>
        <IconButtonPlayground />
        <ExampleGallery
          title="Basic Usage"
          label="Default IconButton"
          kind="default"
          description="Only icon and aria-label are required. All optional visual and interaction props use their actual defaults."
          examples={[{ label: "Default", state: DEFAULTS }]}
        />
        <ExampleGallery
          title="Variants"
          label="Six variants"
          kind="variants"
          description="Each example changes only variant. Non-solid variants use the exact selected accent; ensure that accent contrasts against the surface."
          examples={examplesFor("variant", VARIANTS, "Star")}
        />
        <ExampleGallery
          title="Semantic Colors"
          label="7 colors"
          kind="semantic"
          description="Each example changes only color; the default variant and textColor remain in effect. Some bright backgrounds are intentionally low contrast with the fixed foreground."
          examples={examplesFor("color", COLORS, "Star")}
        />
        <ExampleGallery
          title="Preset Colors"
          label="21 colors"
          kind="preset"
          description="All 21 preset colors use the same default variant and theme-based foreground."
          examples={examplesFor("color", PRESET_COLORS, "Star")}
        />
        <ExampleGallery
          title={'Auto Contrast (textColor="auto")'}
          label="Adaptive foreground"
          kind="auto-contrast"
          description="Explicitly opt into a readable Solid foreground that remains stable through hover and press."
          examples={examplesFor("textColor", ["auto"], "Star")}
        />
        <ExampleGallery
          title="Sizes"
          label="Square target size"
          kind="sizes"
          description="At default theme scale: 32, 38 and 44 pixels."
          examples={examplesFor("size", SIZES, "Plus")}
        />
        <ExampleGallery
          title="Shapes"
          label="Shape"
          kind="shapes"
          examples={examplesFor("shape", SHAPES, "Plus")}
        />
        <ExampleGallery
          title="Radius"
          label="Corner radius"
          kind="radius"
          examples={examplesFor("radius", RADII, "Settings")}
        />
        <ExampleGallery
          title="Loading"
          label="Shared Spinner, delay and custom icon"
          kind="loading"
          description="Loading disables activation immediately. With no custom loading icon, IconButton renders the shared Spinner. Delayed loading preserves the icon until the configured delay."
          examples={[
            { label: "Loading", state: { icon: "Save", "aria-label": "Saving", loading: true } },
            {
              label: "Delay 500ms",
              state: {
                icon: "Save",
                "aria-label": "Saving with delay",
                loading: true,
                loadingDelay: 500,
              },
            },
            {
              label: "Custom icon",
              state: {
                icon: "Refresh",
                "aria-label": "Refreshing",
                loading: true,
                loadingIcon: "Rotate",
              },
            },
          ]}
        />
        <ExampleGallery
          title="Disabled"
          label="Disabled state"
          kind="disabled"
          examples={examplesFor("disabled", [true], "Delete")}
        />
        <ExampleGallery
          title="Ripple"
          label="Click feedback"
          kind="ripple"
          examples={examplesFor("ripple", [true, false], "Plus")}
        />
        <ExampleGallery
          title="Native Link"
          label="Anchor behavior"
          kind="links"
          description="Set href to render an anchor. The first icon jumps to the destination below; the disabled link has no active destination."
          examples={[
            {
              label: "Native link",
              state: {
                icon: "Download",
                "aria-label": "Jump to link destination",
                href: "#iconbutton-link-target",
              },
            },
            {
              label: "Disabled link",
              state: {
                icon: "Download",
                "aria-label": "Disabled link",
                href: "#iconbutton-link-target",
                disabled: true,
              },
            },
          ]}
        />
        <Box id="iconbutton-link-target" as="p" color="muted" style={{ fontSize: 13 }}>
          Native link destination.
        </Box>
        <PropsTable
          title="IconButton props"
          rows={PROPS}
          description={
            <>
              IconButton is an icon-only action with a required accessible name. It accepts relevant
              native button and anchor props. Use square controls instead of full-width icon-only
              actions; use Button for visible loading text or labels. Inherited block and
              loading.text are supported for compatibility but are not recommended for icon-only
              controls. ThemeProvider can set <code>components.IconButton.defaultProps</code>.
            </>
          }
        />
      </Stack>
    </ComponentDefaultsProvider>
  );
}
