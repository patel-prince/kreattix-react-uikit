import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  LuArrowRight,
  LuCheck,
  LuDownload,
  LuLoader,
  LuLoaderPinwheel,
  LuPlus,
  LuRefreshCw,
  LuSave,
  LuSearch,
  LuSend,
  LuSettings,
  LuStar,
  LuTrash2,
} from "react-icons/lu";
import {
  Box,
  Button,
  Flex,
  Stack,
  type ButtonColor,
  type ButtonIconPosition,
  type ButtonRadius,
  type ButtonShape,
  type ButtonSize,
  type ButtonTextColor,
  type ButtonVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost", "soft", "dashed", "link"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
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
  LuStar,
  LuPlus,
  LuSave,
  LuTrash2,
  LuDownload,
  LuSend,
  LuCheck,
  LuArrowRight,
  LuSearch,
  LuSettings,
  LuRefreshCw,
} as const;

type IconName = keyof typeof ICONS;

const LOADING_ICONS = {
  None: null,
  LuLoader,
  LuLoaderPinwheel,
  LuRefreshCw,
} as const;

type LoadingIconName = keyof typeof LOADING_ICONS;

const propDescriptions: Record<string, string> = {
  "variant": "Paint treatment; color is independent.",
  "color": "Semantic or palette accent.",
  "danger": "Shortcut for danger color.",
  "size": "Minimum control height: 32/38/44px at default scale.",
  "textColor": "Adaptive by default or auto; light/dark force foreground for solid.",
  "radius": "Corner radius; theme override applies if unset.",
  "shape": "Regular, pill or circular control. Use an icon and accessible name for circle; avoid full-width circle.",
  "icon": "Decorative icon beside the label.",
  "iconPosition": "Logical start or end (RTL-aware).",
  "loading": "Disables immediately; optional delayed spinner.",
  "loadingIcon": "Custom loading indicator.",
  "loadingText": "Optional replacement label while loading.",
  "fullWidth": "Fill available parent width.",
  "block": "Alias for fullWidth.",
  "autoInsertSpace": "Space two Chinese characters, except link and ghost.",
  "ripple": "Click feedback; respects reduced motion.",
  "href": "Render link; destination removed while disabled/loading.",
  "target / rel / download / referrerPolicy": "Native anchor attributes; blank target defaults to safe rel.",
  "disabled": "Prevent activation.",
  "classNames": "Additional classes on individual parts.",
  "styles": "Inline styles on individual parts.",
};

const fieldStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
};

export function ButtonPage() {
  const [label, setLabel] = useState("Save Changes");
  const [variant, setVariant] = useState<ButtonVariant | "">("");
  const [color, setColor] = useState<ButtonColor | "">("");
  const [size, setSize] = useState<ButtonSize | "">("");
  const [textColor, setTextColor] = useState<ButtonTextColor | "">("");
  const [radius, setRadius] = useState<ButtonRadius | "">("");
  const [shape, setShape] = useState<ButtonShape | "">("");
  const [selectedIcon, setSelectedIcon] = useState<IconName>("LuStar");
  const [iconPosition, setIconPosition] = useState<ButtonIconPosition | "">("");
  const [loading, setLoading] = useState(false);
  const [selectedLoadingIcon, setSelectedLoadingIcon] = useState<LoadingIconName>("None");
  const [loadingText, setLoadingText] = useState("Saving");
  const [disabled, setDisabled] = useState(false);
  const [danger, setDanger] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [delayedLoading, setDelayedLoading] = useState(false);
  const [submissions, setSubmissions] = useState(0);

  const propsList = [
    variant ? `variant="${variant}"` : "",
    color ? `color="${color}"` : "",
    size ? `size="${size}"` : "",
    textColor ? `textColor="${textColor}"` : "",
    radius ? `radius="${radius}"` : "",
    shape ? `shape="${shape}"` : "",
    danger ? `danger` : "",
    selectedIcon !== "None" ? `icon={<${selectedIcon} />}` : "",
    selectedIcon !== "None" && iconPosition ? `iconPosition="${iconPosition}"` : "",
    loading ? `loading` : "",
    loading && selectedLoadingIcon !== "None" ? `loadingIcon={<${selectedLoadingIcon} />}` : "",
    loading && loadingText ? `loadingText="${loadingText}"` : "",
    disabled ? `disabled` : "",
    fullWidth ? `fullWidth` : "",
  ].filter(Boolean);

  const luImports = Array.from(
    new Set(
      [
        selectedIcon !== "None" ? selectedIcon : "",
        loading && selectedLoadingIcon !== "None" ? selectedLoadingIcon : "",
      ].filter(Boolean),
    ),
  );

  const imports = [
    `import { Button } from "@kreattix/react-ui";`,
    luImports.length > 0 ? `import { ${luImports.join(", ")} } from "react-icons/lu";` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const jsxSnippet =
    propsList.length === 0
      ? `<Button>${label}</Button>`
      : propsList.length <= 2
        ? `<Button ${propsList.join(" ")}>${label}</Button>`
        : `<Button\n  ${propsList.join("\n  ")}\n>\n  ${label}\n</Button>`;

  const codeSnippet = `${imports}\n\n${jsxSnippet}`;

  const copyCode = () => {
    navigator.clipboard?.writeText(codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const startDelayedLoading = () => {
    setDelayedLoading(true);
    setTimeout(() => setDelayedLoading(false), 1600);
  };

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{ display: "grid", gridTemplateColumns: "1fr 300px", minHeight: 460 }}
        >
          <Flex
            align="center"
            justify="center"
            p={8}
            bg="surface"
            style={{ overflow: "auto", minWidth: 0 }}
          >
            <Button
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              textColor={textColor || undefined}
              radius={radius || undefined}
              shape={shape || undefined}
              danger={danger}
              icon={(() => {
                const IconComp = ICONS[selectedIcon];
                return IconComp ? <IconComp /> : undefined;
              })()}
              iconPosition={iconPosition || undefined}
              loading={loading}
              loadingIcon={(() => {
                const LoaderComp = LOADING_ICONS[selectedLoadingIcon];
                return LoaderComp ? <LoaderComp /> : undefined;
              })()}
              loadingText={loadingText || undefined}
              disabled={disabled}
              fullWidth={fullWidth}
            >
              {shape === "circle" ? <LuPlus /> : label}
            </Button>
          </Flex>

          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13, overflowY: "auto" }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Label</span>
              <input value={label} onChange={(e) => setLabel(e.target.value)} style={fieldStyle} />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as ButtonVariant | "")}
                style={fieldStyle}
              >
                <option value="">Default (solid)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as ButtonColor | "")}
                style={fieldStyle}
              >
                <option value="">Default (primary)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <optgroup label="Preset colors">
                  {PRESET_COLORS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ButtonSize | "")}
                style={fieldStyle}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Text Color</span>
              <select
                value={textColor}
                onChange={(e) => setTextColor(e.target.value as ButtonTextColor | "")}
                style={fieldStyle}
              >
                <option value="">Use default</option>
                <option value="default">default</option>
                <option value="auto">auto</option>
                <option value="light">light</option>
                <option value="dark">dark</option>
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Shape</span>
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value as ButtonShape | "")}
                style={fieldStyle}
              >
                <option value="">Default</option>
                {SHAPES.filter((s) => s !== "default").map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as ButtonRadius | "")}
                style={fieldStyle}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Icon Position</span>
              <select
                value={iconPosition}
                onChange={(e) => setIconPosition(e.target.value as ButtonIconPosition | "")}
                style={fieldStyle}
              >
                <option value="">Default (start)</option>
                <option value="start">start</option>
                <option value="end">end</option>
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Loading Text</span>
              <input
                value={loadingText}
                onChange={(e) => setLoadingText(e.target.value)}
                placeholder="Optional"
                style={fieldStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Icon (react-icons/lu)</span>
              <select
                value={selectedIcon}
                onChange={(e) => setSelectedIcon(e.target.value as IconName)}
                style={fieldStyle}
              >
                {Object.keys(ICONS).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={loading}
                onChange={(e) => setLoading(e.target.checked)}
              />
              Loading
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Loading Icon (react-icons/lu)</span>
              <select
                value={selectedLoadingIcon}
                onChange={(e) => setSelectedLoadingIcon(e.target.value as LoadingIconName)}
                style={fieldStyle}
              >
                {Object.keys(LOADING_ICONS).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={danger}
                onChange={(e) => setDanger(e.target.checked)}
              />
              Danger
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              Disabled
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={fullWidth}
                onChange={(e) => setFullWidth(e.target.checked)}
              />
              Full Width
            </label>
          </Stack>
        </Box>

        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button
              size="sm"
              variant="ghost"
              color="neutral"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button size="sm" variant="outline" color="neutral" onClick={copyCode}>
              {copiedCode ? "Copied!" : "Copy"}
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={codeSnippet} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre
                  style={{
                    ...style,
                    padding: 16,
                    fontFamily: "var(--kx-font-mono)",
                    fontSize: 13,
                    overflowX: "auto",
                    margin: 0,
                  }}
                >
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          )}
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Solid buttons pick a readable text color for light theme colors. Solid success and warning
          use a darker shade of the theme color so white text keeps good contrast. Outline, ghost,
          soft, dashed and link use color mixes that keep contrast in light and dark mode.
        </p>
        <Stack gap={3} p={3} border radius="md" data-kx-button-variants="">
          {VARIANTS.map((v) => (
            <Flex key={v} gap={3} wrap="wrap" align="center">
              <Box as="span" w={8} color="muted" style={{ fontSize: 13 }}>
                {v}
              </Box>
              {COLORS.map((c) => (
                <Button key={c} variant={v} color={c}>
                  {c}
                </Button>
              ))}
            </Flex>
          ))}
        </Stack>
        <ExampleCode
          code={`<Button variant="soft" color="primary">Soft</Button>\n<Button variant="dashed" color="success">Dashed</Button>\n<Button variant="link" color="info">Link</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Text color</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>textColor</code> sets the text color on solid buttons. <code>default</code>{" "}
          (default) and <code>auto</code> choose black or white for readable contrast on the actual solid background, including hover and pressed states. <code>light</code> forces white
          text and <code>dark</code> forces black text. Other variants ignore this prop. A forced
          color can have lower contrast, so check it with your colors.
        </p>
        <Flex
          gap={3}
          p={3}
          border
          radius="md"
          align="center"
          wrap="wrap"
          data-kx-button-text-color=""
        >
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
        <ExampleCode
          code={`<Button textColor="light">Light text</Button>\n<Button textColor="dark">Dark text</Button>\n<Button textColor="auto">Auto text</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Preset colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>color</code> to any of the {PRESET_COLORS.length} palette colors. Preset colors
          work with every variant. The library automatically chooses a readable solid foreground by default.
        </p>
        <Stack gap={3} p={3} border radius="md" data-kx-button-presets="">
          {(["solid", "outline", "soft"] as ButtonVariant[]).map((v) => (
            <Flex key={v} gap={3} align="start">
              <Box
                as="span"
                w={8}
                color="muted"
                style={{ fontSize: 13, flexShrink: 0, paddingTop: 9 }}
              >
                {v}
              </Box>
              <Flex gap={3} wrap="wrap" align="center" style={{ flex: 1, minWidth: 0 }}>
                {PRESET_COLORS.map((c) => (
                  <Button key={c} variant={v} color={c}>
                    {c}
                  </Button>
                ))}
              </Flex>
            </Flex>
          ))}
        </Stack>
        <ExampleCode
          code={`<Button color="blue">Blue</Button>\n<Button variant="soft" color="purple">Purple</Button>\n<Button variant="outline" color="gold">Gold</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Chinese spacing, block, and ripple
        </h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>autoInsertSpace</code> (default on) inserts a space between two Chinese characters
          on bordered buttons. Set it to <code>false</code> to turn it off. <code>block</code> is an
          alias for <code>fullWidth</code>. <code>ripple</code> (default on) shows a ripple on
          click. The ripple stops for reduced motion, and when the button is disabled or a link
          variant.
        </p>
        <Stack gap={4} p={3} border radius="md" data-kx-button-extras="">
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
          <Box>
            <Button data-demo="block" block icon={<LuDownload />}>
              Block button
            </Button>
          </Box>
          <Flex gap={3} align="center" wrap="wrap">
            <Button data-demo="ripple">Click for ripple</Button>
            <Button data-demo="ripple-off" ripple={false}>
              No ripple
            </Button>
          </Flex>
        </Stack>
        <ExampleCode
          code={`<Button>提交</Button>\n<Button autoInsertSpace={false}>提交</Button>\n<Button block>Full width</Button>\n<Button ripple={false}>No ripple</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Sizes, shapes, and radius
        </h2>
        <Stack gap={4} p={3} border radius="md" data-kx-button-sizes="">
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
                <LuPlus />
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
        <ExampleCode
          code={`<Button size="lg">Large</Button>\n<Button shape="round">Round</Button>\n<Button shape="circle" aria-label="Add"><LuPlus /></Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Icons, loading, and block
        </h2>
        <Stack gap={4} p={3} border radius="md" data-kx-button-loading="">
          <Flex gap={3} align="center" wrap="wrap">
            <Button icon={<LuSave />}>Save</Button>
            <Button variant="outline" icon={<LuArrowRight />} iconPosition="end">
              Next
            </Button>
            <Button variant="ghost" color="danger" icon={<LuTrash2 />}>
              Delete
            </Button>
          </Flex>
          <Flex gap={3} align="center" wrap="wrap">
            <Button loading>Default</Button>
            <Button loading loadingText="Saving">
              Save
            </Button>
            <Button loading loadingIcon={<LuLoader />} loadingText="Syncing">
              Sync
            </Button>
            <Button
              loading={delayedLoading ? { delay: 500, text: "Saving", icon: <LuLoader /> } : false}
              onClick={startDelayedLoading}
              data-kx-button-delay=""
            >
              Load with delay
            </Button>
          </Flex>
          <Box>
            <Button fullWidth icon={<LuDownload />}>
              Full width button
            </Button>
          </Box>
        </Stack>
        <ExampleCode
          code={`<Button icon={<LuSave />}>Save</Button>\n<Button loading={{ delay: 500, text: "Saving" }}>Load</Button>\n<Button fullWidth>Full width</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Links and danger</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>href</code> to render a link. Links keep the button look. A disabled or loading
          link has <code>aria-disabled</code> and temporarily removes its destination, so it cannot navigate via click or browser link actions. <code>danger</code> is a
          shortcut for <code>color="danger"</code>.
        </p>
        <Flex gap={3} p={3} border radius="md" align="center" wrap="wrap" data-kx-button-links="">
          <Button href="#button" variant="link">
            Link button
          </Button>
          <Button href="#button" variant="outline" icon={<LuArrowRight />} iconPosition="end">
            Read docs
          </Button>
          <Button href="https://ant.design" target="_blank" variant="soft" color="info">
            External link
          </Button>
          <Button href="#button" disabled>
            Disabled link
          </Button>
          <Button danger icon={<LuTrash2 />}>
            Delete
          </Button>
        </Flex>
        <ExampleCode
          code={`<Button href="/docs" variant="link">Docs</Button>\n<Button href="/docs" target="_blank">Open</Button>\n<Button danger>Delete</Button>`}
        />
      </section>

      <section data-kx-button-interactions="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Keyboard and responsive use</h2>
        <p style={{ marginTop: 0, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Buttons default to type="button". Set type="submit" for form submission. Labels wrap in narrow containers; start and end icons follow the writing direction.
        </p>
        <Stack gap={3} p={3} border radius="md">
          <form onSubmit={(event) => { event.preventDefault(); setSubmissions((value) => value + 1); }}>
            <Flex gap={2} wrap="wrap">
              <Button data-demo="form-action">Regular action</Button>
              <Button data-demo="form-submit" type="submit">Submit form</Button>
              <Button data-demo="form-disabled" disabled type="submit">Disabled submit</Button>
            </Flex>
            <p role="status">Submissions: {submissions}</p>
          </form>
          <div style={{ width: 160, maxWidth: "100%" }}>
            <Button data-demo="narrow-label" fullWidth>Continue with a longer translated label</Button>
          </div>
          <div dir="rtl">
            <Button data-demo="rtl-icon" icon={<LuArrowRight />} iconPosition="start">RTL icon start</Button>
          </div>
        </Stack>
        <ExampleCode code={'<Button type="submit">Submit form</Button>\\n<Button fullWidth>Long translated label</Button>'} />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  background: "var(--kx-surface)",
                  borderBottom: "1px solid var(--kx-border)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
                <th style={{ padding: "10px 14px" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "variant",
                  "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
                  "'solid'",
                ],
                [
                  "color",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 21 preset colors",
                  "'primary'",
                ],
                ["danger", "boolean", "false"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["textColor", "'default' | 'auto' | 'light' | 'dark'", "'default'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["shape", "'default' | 'round' | 'circle'", "'default'"],
                ["icon", "ReactNode", "—"],
                ["iconPosition", "'start' | 'end'", "'start'"],
                ["loading", "boolean | { delay?, icon?, text? }", "false"],
                ["loadingIcon", "ReactNode", "Built-in spinner"],
                ["loadingText", "ReactNode", "—"],
                ["fullWidth", "boolean", "false"],
                ["block", "boolean (alias for fullWidth)", "false"],
                ["autoInsertSpace", "boolean", "true"],
                ["ripple", "boolean", "true"],
                ["href", "string", "—"],
                ["target / rel / download / referrerPolicy", "link attributes", "—"],
                ["disabled", "boolean", "false"],
                ["classNames", "{ root, icon, spinner, loadingIcon, loadingText, ripple }", "—"],
                ["styles", "{ root, icon, spinner, loadingIcon, loadingText, ripple }", "—"],
              ].map(([prop, type, def]) => (
                <tr key={prop} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{prop}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{type}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{def}</td>
                  <td style={{ padding: "10px 14px" }}>{propDescriptions[prop]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <p style={{ marginTop: 10, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Button accepts HTML button props, React refs and <code>data-*</code> attributes. State callbacks for className and style receive the disabled state. Use an accessible name for icon-only controls.
          <code>ThemeProvider</code> can set <code>components.Button.defaultProps</code> and
          <code>components.Button.radius</code>.
        </p>
      </section>
    </Stack>
  );
}
