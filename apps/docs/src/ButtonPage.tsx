import { useState } from "react";
import {
  ArrowRight,
  Delete,
  Download,
  Loader,
  Plus,
  Refresh,
  Rotate,
  Save,
  Search,
  Send,
  Settings,
  Star,
  Tick,
} from "@kreattix/icons";
import {
  Box,
  Button,
  ComponentDefaultsProvider,
  Flex,
  Stack,
  type ButtonColor,
  type ButtonRadius,
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
  type ButtonProps,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";
import { DemoCard } from "./components/DemoCard";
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

const ICONS = {
  None: null,
  Star,
  Plus,
  Save,
  Delete,
  Download,
  Send,
  Tick,
  ArrowRight,
  Search,
  Settings,
  Refresh,
} as const;

type IconName = keyof typeof ICONS;

const LOADING_ICONS = {
  None: null,
  Loader,
  Rotate,
  Refresh,
} as const;

type LoadingIconName = keyof typeof LOADING_ICONS;

const PROPS: readonly PropRow[] = [
  [
    "variant",
    "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
    "'solid'",
    "Paint treatment; color is independent.",
  ],
  [
    "color",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverse' | 21 preset colors",
    "'primary'",
    "Semantic or palette accent. Inverse is black (light theme) or white (dark theme), available for every variant.",
  ],
  ["danger", "boolean", "false", "Shortcut for danger color."],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Minimum control height: 32/38/44px at default scale."],
  [
    "textColor",
    "'default' | 'auto' | 'light' | 'dark'",
    "'default'",
    "Default is white in light mode, black in dark mode; auto selects one readable foreground on known solid backgrounds and keeps it on hover/press; light/dark force white/black.",
  ],
  [
    "radius",
    "'none' | 'sm' | 'md' | 'lg' | 'full'",
    "'md'",
    "Corner radius; theme override applies if unset.",
  ],
  [
    "shape",
    "'default' | 'round' | 'circle'",
    "'default'",
    "Regular, pill or circular control. Use an icon and accessible name for circle; avoid full-width circle.",
  ],
  ["icon", "ReactNode", "—", "Decorative icon beside the label."],
  ["iconPosition", "'start' | 'end'", "'start'", "Logical start or end (RTL-aware)."],
  [
    "loading",
    "boolean | { delay?, icon?, text? }",
    "false",
    "Disables immediately; optional delayed spinner.",
  ],
  [
    "loadingIcon",
    "ReactNode",
    "Spinner (ring, xs)",
    "Custom loading indicator; otherwise uses the shared Spinner in the button foreground color.",
  ],
  ["loadingText", "ReactNode", "—", "Optional replacement label while loading."],
  ["fullWidth", "boolean", "false", "Fill available parent width."],
  ["block", "boolean (alias for fullWidth)", "false", "Alias for fullWidth."],
  ["autoInsertSpace", "boolean", "true", "Space two Chinese characters, except link and ghost."],
  ["ripple", "boolean", "true", "Click feedback; respects reduced motion."],
  ["href", "string", "—", "Render link; destination removed while disabled/loading."],
  ["disabled", "boolean", "false", "Prevent activation."],
  [
    "classNames",
    "{ root, icon, spinner, loadingIcon, loadingText, ripple }",
    "—",
    "Additional classes on individual parts.",
  ],
  [
    "styles",
    "{ root, icon, spinner, loadingIcon, loadingText, ripple }",
    "—",
    "Inline styles on individual parts.",
  ],
  ["target", "string", "Unset", "Native anchor browsing context; applies with href."],
  [
    "rel",
    "string",
    "noopener noreferrer for _blank",
    "Explicit link relationship overrides the safe default.",
  ],
  ["download", "string", "Unset", "Suggest a downloaded filename for a link."],
  ["referrerPolicy", "ReferrerPolicy", "Unset", "Control referrer information for a link."],
  ["type", "button | submit | reset", "button", "Native button form behavior (ignored for href)."],
  [
    "focusableWhenDisabled",
    "boolean",
    "false",
    "Keep disabled controls keyboard focusable when appropriate.",
  ],
  [
    "children",
    "ReactNode",
    "Unset",
    "Visible button label; icon-only controls need an accessible name.",
  ],
  [
    "className",
    "string | (state) => string",
    "Unset",
    "Root class, optionally derived from disabled state.",
  ],
  [
    "style",
    "CSSProperties | (state) => CSSProperties",
    "Unset",
    "Root styles, optionally derived from disabled state.",
  ],
];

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
      { key: "fullWidth", options: [true, false] },
      { key: "block", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Content & icons",
    fields: [
      { key: "content", text: true, placeholder: "Button label" },
      { key: "icon", options: Object.keys(ICONS) },
      { key: "iconPosition", options: ["start", "end"] },
      { key: "autoInsertSpace", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Loading & interaction",
    fields: [
      { key: "loading", options: [true, false] },
      { key: "loadingDelay", numeric: true },
      { key: "loadingIcon", options: Object.keys(LOADING_ICONS) },
      { key: "loadingText", text: true, placeholder: "Saving" },
      { key: "disabled", options: [true, false] },
      { key: "ripple", options: [true, false] },
      { key: "focusableWhenDisabled", options: [true, false] },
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
const DEFAULTS: PlaygroundState = { content: "Save Changes", icon: "Star" };

function playgroundProps(state: PlaygroundState) {
  const { content, icon, loading, loadingDelay, loadingIcon, loadingText, ...props } = state;
  const label = String(content ?? "");
  const circle = props.shape === "circle";
  const iconName = (circle && (!icon || icon === "None") ? "Plus" : icon) as IconName | undefined;
  const Icon = iconName ? ICONS[iconName] : undefined;
  const loaderName = loadingIcon as LoadingIconName | undefined;
  const LoadingIcon = loaderName ? LOADING_ICONS[loaderName] : undefined;
  const base: PlaygroundState = { ...props };
  if (circle) {
    base["aria-label"] = label || "Add";
    delete base.fullWidth;
    delete base.block;
  }
  if (!Icon) delete base.iconPosition;
  if (base.href) delete base.type;
  else {
    delete base.target;
    delete base.rel;
    delete base.download;
    delete base.referrerPolicy;
  }
  const activeLoading = loading === true;
  const visibleLoadingText = !circle && typeof loadingText === "string" ? loadingText : undefined;
  const delay = typeof loadingDelay === "number" && loadingDelay > 0 ? loadingDelay : undefined;
  const buttonProps: ButtonProps = {
    ...(base as ButtonProps),
    icon: Icon ? <Icon /> : undefined,
    ...(activeLoading && delay !== undefined
      ? {
          loading: {
            delay,
            icon: LoadingIcon ? <LoadingIcon /> : undefined,
            text: visibleLoadingText,
          },
        }
      : {
          loading: loading as boolean | undefined,
          loadingIcon: activeLoading && LoadingIcon ? <LoadingIcon /> : undefined,
          loadingText: activeLoading ? visibleLoadingText : undefined,
        }),
  };
  const attributes = [jsxProps(base)];
  if (Icon && iconName) attributes.push("icon={<" + iconName + " />}");
  if (activeLoading && delay !== undefined) {
    const config = ["delay: " + delay];
    if (LoadingIcon && loaderName) config.push("icon: <" + loaderName + " />");
    if (visibleLoadingText !== undefined)
      config.push("text: " + JSON.stringify(visibleLoadingText));
    attributes.push("loading={{ " + config.join(", ") + " }}");
  } else if (loading !== undefined) {
    attributes.push(loading === true ? "loading" : "loading={false}");
    if (activeLoading && LoadingIcon && loaderName)
      attributes.push("loadingIcon={<" + loaderName + " />}");
    if (activeLoading && visibleLoadingText !== undefined)
      attributes.push(jsxProps({ loadingText: visibleLoadingText }));
  }
  const imports = [
    ...new Set([Icon && iconName, activeLoading && LoadingIcon && loaderName].filter(Boolean)),
  ];
  const args = attributes.filter(Boolean).join(" ");
  const children = circle ? "" : label;
  const safeChildren = /[{}<>&\r\n]/.test(children)
    ? "{" + JSON.stringify(children) + "}"
    : children;
  const jsx =
    "<Button" + (args ? " " + args : "") + (circle ? " />" : ">" + safeChildren + "</Button>");
  const code = [
    'import { Button } from "@kreattix/react-ui";',
    imports.length ? "import { " + imports.join(", ") + ' } from "@kreattix/icons";' : "",
    "",
    jsx,
  ]
    .filter((line, index) => line || index === 2)
    .join("\n");
  return { buttonProps, children, code };
}

function ButtonPlayground() {
  return (
    <LayoutPlayground
      name="Button"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Explore button appearance, size, icons, loading, disabled state and native link behavior. Copy the exact JSX. Unset textColor previews the library default (white in light, black in dark); select auto for contrast. Circle previews use an accessible icon-only label; width and loading text controls apply to non-circular buttons. Clicks on preview links do not navigate."
      renderPreview={(state) => {
        const { buttonProps, children } = playgroundProps(state);
        return (
          <Flex w="full" align="center" justify="center" style={{ minHeight: "100%" }}>
            <Button
              {...buttonProps}
              onClick={(event) => event.preventDefault()}
              onAuxClick={(event) => event.preventDefault()}
              data-testid="button-playground-preview"
            >
              {children}
            </Button>
          </Flex>
        );
      }}
      formatCode={(_, __, state) => playgroundProps(state).code}
    />
  );
}

export function ButtonPage() {
  // Preserve global theme customization but preview the package default in this page.
  return (
    <ComponentDefaultsProvider components={{ Button: { defaultProps: { textColor: "default" } } }}>
      <ButtonPageContent />
    </ComponentDefaultsProvider>
  );
}

function ButtonPageContent() {
  const [delayedLoading, setDelayedLoading] = useState(false);
  const [submissions, setSubmissions] = useState(0);

  const startDelayedLoading = () => {
    setDelayedLoading(true);
    setTimeout(() => setDelayedLoading(false), 1600);
  };

  return (
    <Stack gap={8}>
      <ButtonPlayground />

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          This gallery displays the actual library default: solid foreground is white in light mode
          and black in dark mode, without modifying the selected 500 accent. For readable Solid
          contrast on every palette, choose textColor="auto" (examples below). All non-solid
          variants use the exact selected accent for text and inherited icons, including neutral and
          inverse; Outline and Dashed also use that exact border color. Transparent or tinted
          backgrounds keep their existing design. Bright accents may have low contrast on light
          surfaces; choose a sufficiently contrasting accent. Non-solid variants ignore textColor.
        </p>
        <Stack gap={3} data-kx-button-variants="">
          {VARIANTS.map((v) => (
            <DemoCard
              key={v}
              label={v === "solid" ? "solid (default)" : v}
              data-kx-button-variant-row={v}
            >
              <Flex gap={3} wrap="wrap" align="center">
                {COLORS.map((c) => (
                  <Button key={c} variant={v} color={c}>
                    {c}
                  </Button>
                ))}
              </Flex>
            </DemoCard>
          ))}
        </Stack>
        <DemoCard
          label={'solid (textColor="auto")'}
          description="Adaptive foreground stays the same on hover and press; recommended for accessibility."
          data-kx-button-auto-semantic=""
        >
          <Flex gap={3} wrap="wrap" align="center">
            {COLORS.map((color) => (
              <Button key={color} color={color} textColor="auto">
                {color}
              </Button>
            ))}
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`<Button>Default solid</Button>\n<Button color="inverse">Inverse solid</Button>\n<Button variant="outline" color="inverse">Inverse outline</Button>\n<Button color="warning" textColor="auto">Readable warning</Button>\n<Button variant="soft" color="primary">Soft</Button>\n<Button variant="dashed" color="success">Dashed</Button>\n<Button variant="link" color="info">Link</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Text color</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>textColor</code> sets the text color on solid buttons. <code>default</code> (also
          used when omitted) fixes white text in light theme and black in dark theme, including
          hover and pressed states. Only <code>auto</code> adapts black or white to the actual
          background. <code>light</code> forces white and <code>dark</code> forces black. Other
          variants ignore this prop. Fixed modes may not satisfy WCAG AA on many bright colors; use
          auto when contrast is required. Documentation navigation and general interaction examples
          opt into auto for legibility, while the default gallery and playground show the real
          library default.
        </p>
        <DemoCard label="Foreground contrast" data-kx-button-text-color="">
          <Flex gap={3} align="center" wrap="wrap">
            <Button data-demo="default" color="primary" textColor="default">
              Default
            </Button>
            <Button data-demo="auto" color="primary" textColor="auto">
              Auto
            </Button>
            <Button data-demo="light" color="primary" textColor="light">
              Light
            </Button>
            <Button data-demo="dark" color="primary" textColor="dark">
              Dark
            </Button>
            <Button data-demo="outline" variant="outline" textColor="light">
              Outline
            </Button>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`<Button textColor="light">Light text</Button>\n<Button textColor="dark">Dark text</Button>\n<Button textColor="auto">Auto text</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Preset colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>color</code> to any of the {PRESET_COLORS.length} palette colors. Preset colors
          work with every variant. The default gallery uses theme-fixed solid foreground and exact
          accent for non-solid variants. Choose auto for Solid readable contrast; select a
          contrasting accent for other variants.
        </p>
        <Stack gap={3} data-kx-button-presets="">
          {(["solid", "outline", "soft"] as ButtonVariant[]).map((v) => (
            <DemoCard
              key={v}
              label={v === "solid" ? "solid (default)" : v}
              data-kx-button-preset-row={v}
            >
              <Flex gap={3} wrap="wrap" align="center" style={{ flex: 1, minWidth: 0 }}>
                {PRESET_COLORS.map((c) => (
                  <Button key={c} variant={v} color={c}>
                    {c}
                  </Button>
                ))}
              </Flex>
            </DemoCard>
          ))}
        </Stack>
        <DemoCard
          label={'solid (textColor="auto")'}
          description="All 21 presets with adaptive contrast; text stays the same on hover and press."
          data-kx-button-auto-presets=""
        >
          <Flex gap={3} wrap="wrap" align="center">
            {PRESET_COLORS.map((color) => (
              <Button key={color} color={color} textColor="auto">
                {color}
              </Button>
            ))}
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`<Button color="blue">Blue</Button>\n<Button color="blue" textColor="auto">Readable blue</Button>\n<Button variant="soft" color="purple">Purple</Button>\n<Button variant="outline" color="gold">Gold</Button>`}
        />
      </section>

      <Stack gap={8} data-kx-button-extras="">
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Chinese spacing</h2>
          <DemoCard
            label="Automatic Chinese spacing"
            description="autoInsertSpace is enabled by default for two Chinese characters, except Ghost and Link. Set it to false to turn it off."
          >
            <Flex gap={3} align="center" wrap="wrap">
              <Button data-demo="cjk-default">提交</Button>
              <Button data-demo="cjk-off" autoInsertSpace={false}>
                提交
              </Button>
              <Button data-demo="cjk-link" variant="link">
                提交
              </Button>
              <Button data-demo="cjk-long">保存草稿</Button>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`<Button>提交</Button>\n<Button autoInsertSpace={false}>提交</Button>\n<Button variant="link">提交</Button>\n<Button>保存草稿</Button>`}
          />
        </section>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Block</h2>
          <DemoCard
            label="Full width"
            description="block is an alias for fullWidth; the button fills its container."
          >
            <Box>
              <Button data-demo="block" block icon={<Download />}>
                Block button
              </Button>
            </Box>
          </DemoCard>
          <ExampleCode
            code={`import { Download } from "@kreattix/icons";\n\n<Button block icon={<Download />}>Block button</Button>`}
          />
        </section>
        <section data-kx-button-ripple="">
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Ripple On / Off</h2>
          <DemoCard
            label="Click feedback"
            description="Ripple is enabled by default. Click either button to compare. It respects reduced motion and is suppressed for disabled buttons and the Link variant."
          >
            <Flex gap={3} align="center" wrap="wrap">
              <Button data-demo="ripple">Ripple On</Button>
              <Button data-demo="ripple-off" ripple={false}>
                Ripple Off
              </Button>
            </Flex>
          </DemoCard>
          <ExampleCode
            code={`<Button>Ripple On</Button>\n<Button ripple={false}>Ripple Off</Button>`}
          />
        </section>
      </Stack>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Sizes, shapes, and radius
        </h2>
        <DemoCard label="Size, shape and radius options" data-kx-button-sizes="">
          <Stack gap={4}>
            <Flex gap={3} align="center" wrap="wrap">
              {SIZES.map((s) => (
                <Button key={s} size={s}>
                  Size {s.toUpperCase()}
                </Button>
              ))}
            </Flex>
            <Flex gap={3} align="center" wrap="wrap">
              <Button shape="round">Round</Button>
              {SIZES.map((s) => (
                <Button key={s} size={s} shape="circle" aria-label={`Add ${s}`}>
                  <Plus size="1.125em" />
                </Button>
              ))}
            </Flex>
            <Flex gap={3} align="center" wrap="wrap">
              {RADII.map((r) => (
                <Button key={r} radius={r}>
                  Radius {r}
                </Button>
              ))}
            </Flex>
          </Stack>
        </DemoCard>
        <ExampleCode
          code={`import { Plus } from "@kreattix/icons";\n\n<Button size="lg">Large</Button>\n<Button shape="round">Round</Button>\n<Button shape="circle" aria-label="Add"><Plus size="1.125em" /></Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Icons, loading, and block
        </h2>
        <DemoCard label="Icon and loading states" data-kx-button-loading="">
          <Stack gap={4}>
            <Flex gap={3} align="center" wrap="wrap">
              <Button icon={<Save />}>Save</Button>
              <Button variant="outline" icon={<ArrowRight />} iconPosition="end">
                Next
              </Button>
              <Button variant="ghost" color="danger" icon={<Delete />}>
                Delete
              </Button>
            </Flex>
            <Flex gap={3} align="center" wrap="wrap">
              <Button loading>Default</Button>
              <Button loading styles={{ spinner: { width: 24, height: 24 } }}>
                Larger spinner
              </Button>
              <Button loading loadingText="Saving">
                Save
              </Button>
              <Button loading loadingIcon={<Loader />} loadingText="Syncing">
                Sync
              </Button>
              <Button
                loading={delayedLoading ? { delay: 500, text: "Saving" } : false}
                onClick={startDelayedLoading}
                data-kx-button-delay=""
              >
                Load with delay
              </Button>
            </Flex>
            <Box>
              <Button fullWidth icon={<Download />}>
                Full width button
              </Button>
            </Box>
          </Stack>
        </DemoCard>
        <ExampleCode
          code={`import { Save, Loader, Download } from "@kreattix/icons";\n\n<Button icon={<Save />}>Save</Button>\n<Button loading>Default</Button>\n<Button loading styles={{ spinner: { width: 24, height: 24 } }}>Larger spinner</Button>\n<Button loading loadingIcon={<Loader />} loadingText="Syncing">Sync</Button>\n<Button loading={{ delay: 500, text: "Saving" }}>Load</Button>\n<Button fullWidth icon={<Download />}>Full width</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Auto contrast on custom backgrounds
        </h2>
        <p style={{ fontSize: 13, color: "var(--kx-text-muted)" }}>
          Opt in to <code>textColor="auto"</code> for solid colors, including browser-supported
          colors and transparency over a known solid backdrop. For gradients, background images,
          blending or an unknown backdrop, explicitly choose and verify foreground contrast.
        </p>
        <DemoCard label="Custom color and alpha" data-kx-button-auto-custom="">
          <Flex gap={3} wrap="wrap">
            <Button textColor="auto" style={{ backgroundColor: "color(display-p3 0.1 0.1 0.1)" }}>
              Display P3
            </Button>
            <Button textColor="auto" style={{ backgroundColor: "lab(90% 0 0)" }}>
              Lab
            </Button>
            <Button textColor="auto" style={{ backgroundColor: "oklab(0.9 0 0)" }}>
              Oklab
            </Button>
            <Box style={{ backgroundColor: "#ffffff", padding: 8 }}>
              <Button textColor="auto" style={{ backgroundColor: "rgb(0 0 0 / 10%)" }}>
                Light backdrop
              </Button>
            </Box>
            <Box style={{ backgroundColor: "#000000", padding: 8 }}>
              <Button textColor="auto" style={{ backgroundColor: "rgb(255 255 255 / 10%)" }}>
                Dark backdrop
              </Button>
            </Box>
            <Button textColor="light" style={{ backgroundImage: "linear-gradient(#000, #222)" }}>
              Explicit gradient
            </Button>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`<Button textColor="auto" style={{ backgroundColor: "lab(90% 0 0)" }}>Lab</Button>\n<div style={{ backgroundColor: "#fff" }}>\n  <Button textColor="auto" style={{ backgroundColor: "rgb(0 0 0 / 10%)" }}>Light backdrop</Button>\n</div>\n<Button textColor="light" style={{ backgroundImage: "linear-gradient(#000, #222)" }}>Explicit gradient</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Links and danger</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>href</code> to render a link. Links keep the button look. A disabled or loading
          link has <code>aria-disabled</code> and temporarily removes its destination, so it cannot
          navigate via click or browser link actions. <code>danger</code> is a shortcut for{" "}
          <code>color="danger"</code>.
        </p>
        <DemoCard label="Link and destructive actions" data-kx-button-links="">
          <Flex gap={3} align="center" wrap="wrap">
            <Button href="#button" variant="link">
              Link button
            </Button>
            <Button href="#button" variant="outline" icon={<ArrowRight />} iconPosition="end">
              Read docs
            </Button>
            <Button href="https://ant.design" target="_blank" variant="soft" color="info">
              External link
            </Button>
            <Button href="#button" disabled>
              Disabled link
            </Button>
            <Button danger icon={<Delete />}>
              Delete
            </Button>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`import { ArrowRight, Delete } from "@kreattix/icons";\n\n<Button href="/docs" variant="link">Docs</Button>\n<Button href="/docs" variant="outline" icon={<ArrowRight />} iconPosition="end">Read docs</Button>\n<Button href="/docs" target="_blank">Open</Button>\n<Button danger icon={<Delete />}>Delete</Button>`}
        />
      </section>

      <section data-kx-button-interactions="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Keyboard and responsive use
        </h2>
        <p style={{ marginTop: 0, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Buttons default to type="button". Set type="submit" for form submission. Labels wrap in
          narrow containers; start and end icons follow the writing direction.
        </p>
        <DemoCard label="Interactive keyboard and layout examples">
          <Stack gap={3}>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubmissions((value) => value + 1);
              }}
            >
              <Flex gap={2} wrap="wrap">
                <Button data-demo="form-action">Regular action</Button>
                <Button data-demo="form-submit" type="submit">
                  Submit form
                </Button>
                <Button data-demo="form-disabled" disabled type="submit">
                  Disabled submit
                </Button>
              </Flex>
              <p role="status">Submissions: {submissions}</p>
            </form>
            <div style={{ width: 160, maxWidth: "100%" }}>
              <Button data-demo="narrow-label" fullWidth>
                Continue with a longer translated label
              </Button>
            </div>
            <div dir="rtl">
              <Button data-demo="rtl-icon" icon={<ArrowRight />} iconPosition="start">
                RTL icon start
              </Button>
            </div>
          </Stack>
        </DemoCard>
        <ExampleCode
          code={
            'import { ArrowRight } from "@kreattix/icons";\n\n<Button type="submit">Submit form</Button>\n<Button fullWidth>Long translated label</Button>\n<div dir="rtl"><Button icon={<ArrowRight />} iconPosition="start">RTL icon start</Button></div>'
          }
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Part customization</h2>
        <DemoCard
          label="Root and icon styling"
          description="Use classNames and styles to customize the named parts without replacing the button."
        >
          <Button
            variant="outline"
            icon={<Save />}
            classNames={{ root: "save-button", icon: "save-icon" }}
            styles={{ root: { fontWeight: 600 }, icon: { color: "var(--kx-success-text)" } }}
          >
            Save
          </Button>
        </DemoCard>
        <ExampleCode
          code={
            'import { Save } from "@kreattix/icons";\n\n<Button variant="outline" icon={<Save />} classNames={{ root: "save-button", icon: "save-icon" }} styles={{ root: { fontWeight: 600 }, icon: { color: "var(--kx-success-text)" } }}>Save</Button>'
          }
        />
      </section>
      <PropsTable
        title="Button Props"
        rows={PROPS}
        description="Button accepts native HTML button attributes, React refs, Base UI state callbacks and data-* attributes. With href, ButtonLinkProps infers native anchor attributes, events and refs (no Base UI event methods). ThemeProvider supports component defaults and button radius. Give icon-only controls an accessible name. Link-only attributes apply when href is set."
      />
    </Stack>
  );
}
