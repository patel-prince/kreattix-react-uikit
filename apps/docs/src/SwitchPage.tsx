import { useState } from "react";
import {
  Box,
  Button,
  ComponentDefaultsProvider,
  Flex,
  Stack,
  Switch,
  type SwitchColor,
  type SwitchLabelPosition,
  type SwitchSize,
  type SwitchVariant,
} from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const VARIANTS: readonly SwitchVariant[] = ["default", "thin"];
const SIZES: readonly SwitchSize[] = ["sm", "md", "lg"];
const COLORS: readonly SwitchColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
];
const POSITIONS: readonly SwitchLabelPosition[] = ["start", "end"];
const DEFAULTS: PlaygroundState = {};
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "size", options: SIZES },
      { key: "color", options: COLORS },
      { key: "labelPosition", options: POSITIONS },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Content",
    fields: [
      { key: "label", text: true, placeholder: "Enable notifications" },
      { key: "dir", options: ["ltr", "rtl"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "State & form",
    fields: [
      { key: "defaultChecked", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "readOnly", options: [true, false] },
      { key: "required", options: [true, false] },
      { key: "error", options: [true, false] },
      { key: "name", text: true },
      { key: "value", text: true },
      { key: "uncheckedValue", text: true },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

const PROPS: readonly PropRow[] = [
  [
    "checked",
    "boolean",
    "Unset",
    "Controlled checked state; the owner updates it in onCheckedChange.",
  ],
  [
    "defaultChecked",
    "boolean",
    "false",
    "Initial uncontrolled state, restored by native form reset.",
  ],
  [
    "onCheckedChange",
    "(checked: boolean) => void",
    "Unset",
    "Called exactly once per user toggle, not when resetting or changing controlled props.",
  ],
  [
    "size",
    "'sm' | 'md' | 'lg'",
    "'md'",
    "Track dimensions 32×18, 40×22 or 48×26px at default scale; the pointer target is at least 24px tall.",
  ],
  [
    "variant",
    "'default' | 'thin'",
    "'default'",
    "Default pill or slim track with a larger circular thumb (18, 22, 26px) and a 2px track-colored border, no shadow. Interaction and native form behavior are identical.",
  ],
  [
    "color",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
    "'primary'",
    "Checked fill and perimeter use the exact selected semantic color; unchecked uses the theme muted text token; thumb is pure white in light and pure black in dark mode.",
  ],
  [
    "label",
    "ReactNode",
    "Unset",
    "Visible associated label; use aria-label or aria-labelledby if omitted.",
  ],
  [
    "labelPosition",
    "'start' | 'end'",
    "'end'",
    "Logical placement of the visible label, respecting reading direction.",
  ],
  [
    "disabled",
    "boolean",
    "false",
    "Prevents interaction and excludes the value from native form submission.",
  ],
  [
    "readOnly",
    "boolean",
    "false",
    "Prevents changes while remaining focusable and preserving native submission; required validation is bypassed.",
  ],
  [
    "required",
    "boolean",
    "false",
    "Requires the switch to be checked for native form validity when editable.",
  ],
  [
    "error",
    "boolean",
    "false",
    "Adds visible invalid styling and aria-invalid; compatible with Form.Item.",
  ],
  ["name", "string", "Unset", "Native submitted field name."],
  [
    "form",
    "string",
    "Unset",
    "ID of the native form that owns the switch, including forms outside its DOM ancestry.",
  ],
  ["value", "string", "'on'", "Value submitted when checked, using native checkbox semantics."],
  [
    "uncheckedValue",
    "string",
    "Unset",
    "Optional submitted value when unchecked; otherwise omitted.",
  ],
  ["id", "string", "Generated", "ID of the native switch button; supports an external label."],
  [
    "dir",
    "'ltr' | 'rtl'",
    "Inherited",
    "Text direction, including thumb movement and label placement.",
  ],
  [
    "ref",
    "Ref<HTMLButtonElement>",
    "Unset",
    "Ref to the visible native button with switch semantics.",
  ],
  ["className", "string", "Unset", "Class applied to the wrapper."],
  ["classNames", "SwitchClassNames", "Unset", "Named classes for root, control, thumb and label."],
  ["style", "CSSProperties", "Unset", "Inline wrapper styles."],
  ["aria-label", "string", "Unset", "Accessible name when a visible label is not available."],
  ["aria-labelledby", "string", "Unset", "IDs of elements providing the accessible name."],
  ["aria-describedby", "string", "Unset", "IDs of elements describing the switch."],
  [
    "aria-invalid",
    "boolean | 'grammar' | 'spelling'",
    "Unset",
    "Assistive-technology invalid state.",
  ],
];

function SwitchPlayground() {
  const [resetKey, setResetKey] = useState(0);
  return (
    <LayoutPlayground
      name="Switch"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Start with package defaults. Toggle the switch or modify its appearance and native state; the generated JSX matches the preview. Changing the initial state resets the uncontrolled example."
      onReset={() => setResetKey((key) => key + 1)}
      formatCode={(_attrs, _itemAttrs, state) => {
        const props = { ...state };
        if (props.variant === "default") delete props.variant;
        if (!props.label) props["aria-label"] = "Switch";
        return `import { Switch } from "@kreattix/react-ui";\n\n<Switch ${jsxProps(props)} />`;
      }}
      renderPreview={(state) => (
        <Switch
          key={`${resetKey}:${String(state.defaultChecked)}`}
          label={state.label as string | undefined}
          aria-label={state.label ? undefined : "Switch"}
          variant={state.variant as SwitchVariant | undefined}
          size={state.size as SwitchSize | undefined}
          color={state.color as SwitchColor | undefined}
          labelPosition={state.labelPosition as SwitchLabelPosition | undefined}
          dir={state.dir as "ltr" | "rtl" | undefined}
          defaultChecked={state.defaultChecked as boolean | undefined}
          disabled={state.disabled as boolean | undefined}
          readOnly={state.readOnly as boolean | undefined}
          required={state.required as boolean | undefined}
          error={state.error as boolean | undefined}
          name={state.name as string | undefined}
          value={state.value as string | undefined}
          uncheckedValue={state.uncheckedValue as string | undefined}
        />
      )}
    />
  );
}

function ControlledDemo() {
  const [checked, setChecked] = useState(false);
  return (
    <Flex gap={3} align="center" wrap="wrap">
      <Switch label="Controlled notifications" checked={checked} onCheckedChange={setChecked} />
      <Box as="output" aria-live="polite">
        {checked ? "On" : "Off"}
      </Box>
    </Flex>
  );
}

function NativeFormDemo() {
  const [result, setResult] = useState("Not submitted");
  return (
    <form
      data-demo="switch-native-form"
      onSubmit={(event) => {
        event.preventDefault();
        setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
      onReset={() => setResult("Not submitted")}
    >
      <Stack gap={3} align="start">
        <Switch name="agreement" label="Accept terms" required />
        <Switch
          variant="thin"
          name="notifications"
          value="yes"
          uncheckedValue="no"
          defaultChecked
          label="Email updates"
        />
        <Switch name="disabled" disabled defaultChecked label="Disabled option" />
        <Switch name="readonly" readOnly defaultChecked label="Read-only setting" />
        <Flex gap={2} wrap="wrap">
          <Button type="submit">Submit switch form</Button>
          <Button type="reset" variant="outline" color="neutral">
            Reset switch form
          </Button>
        </Flex>
        <Box as="output" aria-live="polite" data-demo="switch-form-result">
          {result}
        </Box>
      </Stack>
    </form>
  );
}

function SwitchAppearanceGallery({ variant }: { variant: SwitchVariant }) {
  const thin = variant === "thin";
  const title = thin ? "Thin" : "Default";
  const attrs = thin ? ' variant="thin"' : "";
  const demo = thin ? "switch-thin" : "switch";
  return (
    <Box>
      <DemoCard
        label={`${title} sizes`}
        data-demo={`${demo}-sizes`}
        description={
          thin
            ? "Slim track, 2px track-colored thumb border, no shadow. The thumb covers the terminal cap without changing the control footprint."
            : undefined
        }
      >
        <Flex gap={4} wrap="wrap" align="center">
          {SIZES.map((size) => (
            <Switch
              key={size}
              variant={thin ? "thin" : undefined}
              size={size}
              defaultChecked
              label={size}
            />
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode
        code={SIZES.map(
          (size) => `<Switch${attrs} size="${size}" defaultChecked label="${size}" />`,
        ).join("\n")}
      />
      <Box mt={3}>
        <DemoCard label={`${title} colors`} data-demo={`${demo}-colors`}>
          <Flex gap={4} wrap="wrap" align="center">
            {COLORS.map((color) => (
              <Switch
                key={color}
                variant={thin ? "thin" : undefined}
                color={color}
                defaultChecked
                label={color}
              />
            ))}
          </Flex>
        </DemoCard>
      </Box>
      <ExampleCode
        code={COLORS.map(
          (color) => `<Switch${attrs} color="${color}" defaultChecked label="${color}" />`,
        ).join("\n")}
      />
    </Box>
  );
}
const ACTION_DEFAULTS = {
  Button: { defaultProps: { textColor: "default" } },
  IconButton: { defaultProps: { textColor: "default" } },
} as const;

export function SwitchPage() {
  return (
    <ComponentDefaultsProvider components={ACTION_DEFAULTS}>
      <Stack gap={8}>
        <SwitchPlayground />
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
            Variants, sizes and colors
          </h2>
          <Stack gap={4} data-demo="switch-appearance">
            {VARIANTS.map((variant) => (
              <SwitchAppearanceGallery key={variant} variant={variant} />
            ))}
          </Stack>
          <Box as="p" color="muted" mt={3} style={{ fontSize: 13 }}>
            Both variants preserve the exact checked accent with a pure white thumb in light mode
            and a pure black thumb in dark mode. Some bright checked tracks in light mode can have
            reduced non-text thumb contrast; choose a suitably contrasting color when visual
            distinction is essential.
          </Box>
        </section>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>States and labels</h2>
          <DemoCard label="State and direction" data-demo="switch-states">
            <Stack gap={3} align="start">
              <Switch label="Off" />
              <Switch defaultChecked label="On" />
              <Switch disabled label="Disabled off" />
              <Switch defaultChecked disabled label="Disabled on" />
              <Switch readOnly defaultChecked label="Read-only" />
              <Switch error label="Invalid" />
              <Switch labelPosition="start" label="Label start" />
              <Switch dir="rtl" defaultChecked label="RTL direction" />
              <Switch variant="thin" label="Thin off" />
              <Switch variant="thin" defaultChecked label="Thin on" />
              <Switch variant="thin" disabled label="Thin disabled" />
              <Switch variant="thin" readOnly defaultChecked label="Thin read-only" />
            </Stack>
          </DemoCard>
          <ExampleCode
            code={
              '<Switch label="Off" />\n<Switch defaultChecked label="On" />\n<Switch disabled label="Disabled off" />\n<Switch defaultChecked disabled label="Disabled on" />\n<Switch readOnly defaultChecked label="Read-only" />\n<Switch error label="Invalid" />\n<Switch labelPosition="start" label="Label start" />\n<Switch dir="rtl" defaultChecked label="RTL direction" />\n<Switch variant="thin" label="Thin off" />\n<Switch variant="thin" defaultChecked label="Thin on" />\n<Switch variant="thin" disabled label="Thin disabled" />\n<Switch variant="thin" readOnly defaultChecked label="Thin read-only" />'
            }
          />
        </section>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Controlled state</h2>
          <DemoCard label="Controlled switch">
            <ControlledDemo />
          </DemoCard>
          <ExampleCode
            code={
              'const [checked, setChecked] = useState(false);\n<Switch label="Controlled notifications" checked={checked} onCheckedChange={setChecked} />'
            }
          />
        </section>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
            Native form integration
          </h2>
          <DemoCard
            label="Name, value, required, reset"
            description="The required agreement must be on. Disabled fields are omitted, read-only fields retain their values, and uncheckedValue is optional."
          >
            <NativeFormDemo />
          </DemoCard>
          <ExampleCode
            code={
              '<form>\n  <Switch name="agreement" label="Accept terms" required />\n  <Switch variant="thin" name="notifications" value="yes" uncheckedValue="no" defaultChecked label="Email updates" />\n  <Switch name="disabled" defaultChecked disabled label="Disabled option" />\n  <Switch name="readonly" defaultChecked readOnly label="Read-only setting" />\n  <Button type="submit">Submit switch form</Button>\n  <Button type="reset" variant="outline" color="neutral">Reset switch form</Button>\n</form>'
            }
          />
        </section>
        <PropsTable
          title="Switch props"
          rows={PROPS}
          description="Switch is a native button with switch semantics and an associated native form field. Use a visible label or an accessible name. For Form.Item set valuePropName to checked."
        />
      </Stack>
    </ComponentDefaultsProvider>
  );
}
