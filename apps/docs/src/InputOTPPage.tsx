import { useState } from "react";
import { Box, Flex, Input, Stack, type InputOTPProps } from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: ["outline", "filled", "ghost"], responsive: false },
      { key: "size", options: ["sm", "md", "lg"], responsive: false },
      { key: "radius", options: ["none", "sm", "md", "lg", "full"], responsive: false },
      { key: "fullWidth", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Code",
    fields: [
      { key: "length", options: [4, 5, 6, 8, 10, 12], responsive: false },
      { key: "mode", options: ["numeric", "alphanumeric"], responsive: false },
      { key: "defaultValue", text: true, placeholder: "Optional code", responsive: false },
      { key: "masked", options: [true, false], responsive: false },
    ],
  },
  {
    label: "State",
    fields: [
      { key: "disabled", options: [true, false], responsive: false },
      { key: "readOnly", options: [true, false], responsive: false },
      { key: "error", options: [true, false], responsive: false },
      { key: "success", options: [true, false], responsive: false },
      { key: "required", options: [true, false], responsive: false },
    ],
  },
];

const OTP_PROPS: readonly PropRow[] = [
  ["length", "number", "6", "Number of cells, clamped to 1–12."],
  [
    "mode",
    "'numeric' | 'alphanumeric'",
    "'numeric'",
    "Accept ASCII digits or letters and digits. Leading zeros are preserved.",
  ],
  ["value", "string", "Unset", "Controlled code. Update it in onChange."],
  ["defaultValue", "string", "''", "Initial uncontrolled code, normalized to mode and length."],
  [
    "onChange",
    "(value: string) => void",
    "Unset",
    "Reports the normalized code string, not a native event. Works directly with Form.Item.",
  ],
  [
    "onComplete",
    "(value: string) => void",
    "Unset",
    "Reports an edited code when all cells are filled; does not run for initial or programmatic values.",
  ],
  [
    "masked",
    "boolean",
    "false",
    "Display dots instead of code characters; the native input uses password semantics.",
  ],
  ["variant", "'outline' | 'filled' | 'ghost'", "'outline'", "Shared Input appearance."],
  [
    "size",
    "'sm' | 'md' | 'lg'",
    "'md'",
    "Shared Input heights of 32, 38 or 44 pixels at default scale.",
  ],
  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'", "Shared Input radius."],
  ["fullWidth", "boolean", "false", "Stretch cells across the available width."],
  ["error", "boolean", "false", "Error state and aria-invalid."],
  ["success", "boolean", "false", "Success appearance; error takes precedence."],
  ["disabled", "boolean", "false", "Native disabled field."],
  ["readOnly", "boolean", "false", "Native read-only field."],
  [
    "required",
    "boolean",
    "false",
    "Require a code; nonempty codes must match the configured length.",
  ],
  ["name", "string", "Unset", "Submit one code string in a native form."],
  [
    "autoComplete",
    "string",
    "'one-time-code'",
    "Allow compatible browsers to offer one-time code autofill.",
  ],
  ["inputMode", "HTML inputMode", "numeric or text", "Override the keyboard hint."],
  ["className / style", "string / CSSProperties", "Unset", "Style the root container."],
  [
    "classNames",
    "{ root?, slot?, input? }",
    "Unset",
    "Custom classes for root, every cell, and the native input.",
  ],
  ["ref", "Ref<HTMLInputElement>", "Unset", "Native input reference."],
  [
    "aria-label / id",
    "string",
    "Unset",
    "Provide an accessible name, directly or through a label.",
  ],
];

const IMPORT = 'import { Input } from "@kreattix/react-ui";';
type Demo = { label: string; props: InputOTPProps };

function Examples({
  title,
  section,
  description,
  demos,
}: {
  title: string;
  section: string;
  description: string;
  demos: readonly Demo[];
}) {
  const examples = demos.map(({ label, props }) => {
    const attrs = jsxProps({ "aria-label": label, ...props } as PlaygroundState);
    return "<Input.OTP " + attrs + " />";
  });
  return (
    <section data-kx-input-otp-section={section}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard label={title} description={description}>
        <Flex gap={4} wrap="wrap" align="start">
          {demos.map(({ label, props }) => (
            <Stack
              key={label}
              gap={1}
              style={{
                maxWidth: "100%",
                minWidth: 0,
                ...(props.fullWidth ? { width: "100%" } : {}),
              }}
            >
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                {label}
              </Box>
              <Input.OTP {...props} aria-label={label} data-demo={label} />
            </Stack>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode code={[IMPORT, "", ...examples].join("\n")} />
    </section>
  );
}

function ControlledExample() {
  const [value, setValue] = useState("");
  const [complete, setComplete] = useState(false);
  return (
    <Stack gap={2}>
      <Input.OTP
        aria-label="Controlled code"
        value={value}
        onChange={(next) => {
          setValue(next);
          setComplete(false);
        }}
        onComplete={() => setComplete(true)}
      />
      <Box role="status" color="muted">
        {complete ? "Code complete" : "Enter the six-digit code"}
      </Box>
    </Stack>
  );
}

export function InputOTPPage() {
  const [reset, setReset] = useState(0);
  return (
    <Stack gap={8}>
      <LayoutPlayground
        name="InputOTP"
        groups={GROUPS}
        defaults={{}}
        labels={[]}
        description="One native input with visual cells. Paste a code, type, or navigate using the keyboard."
        renderPreview={(root) => (
          <Input.OTP
            key={reset + ":" + String(root.defaultValue ?? "")}
            aria-label="OTP playground"
            data-testid="input-otp-playground-preview"
            {...(root as InputOTPProps)}
          />
        )}
        formatCode={(_, __, state) =>
          IMPORT +
          "\n\n<Input.OTP " +
          jsxProps({ "aria-label": "OTP playground", ...state }) +
          " />"
        }
        onReset={() => setReset((count) => count + 1)}
      />
      <Examples
        title="Basic"
        section="default"
        description="Six numeric cells by default. Enter, paste or edit the code with one native input."
        demos={[{ label: "Verification code", props: {} }]}
      />
      <Examples
        title="Length"
        section="length"
        description="Choose the number of code cells. In a narrow container the code scrolls horizontally to keep each cell readable."
        demos={[
          { label: "Four digits", props: { length: 4 } },
          { label: "Eight digits", props: { length: 8 } },
        ]}
      />
      <Examples
        title="Variants"
        section="variants"
        description="The shared Input appearance variants."
        demos={[
          { label: "Outline", props: { variant: "outline" } },
          { label: "Filled", props: { variant: "filled" } },
          { label: "Ghost", props: { variant: "ghost" } },
        ]}
      />
      <Examples
        title="Sizes"
        section="sizes"
        description="Shared input control heights."
        demos={[
          { label: "Small", props: { size: "sm" } },
          { label: "Medium", props: { size: "md" } },
          { label: "Large", props: { size: "lg" } },
        ]}
      />
      <Examples
        title="Radius"
        section="radius"
        description="The five shared radius options."
        demos={["none", "sm", "md", "lg", "full"].map((radius) => ({
          label: radius,
          props: { radius: radius as InputOTPProps["radius"] },
        }))}
      />
      <Examples
        title="Modes"
        section="mode"
        description="Numeric by default, or alphanumeric when the code contains letters."
        demos={[
          { label: "Numeric", props: {} },
          { label: "Alphanumeric", props: { mode: "alphanumeric" } },
        ]}
      />
      <Examples
        title="Masked"
        section="masked"
        description="Hide the displayed code characters. Masking is visual, not verification or storage."
        demos={[{ label: "Masked code", props: { masked: true } }]}
      />
      <Examples
        title="States"
        section="states"
        description="Native disabled and read-only states, plus error and success styling."
        demos={[
          { label: "Disabled", props: { disabled: true, defaultValue: "123456" } },
          { label: "Read only", props: { readOnly: true, defaultValue: "123456" } },
          { label: "Error", props: { error: true } },
          { label: "Success", props: { success: true } },
        ]}
      />
      <Examples
        title="Full width"
        section="fullwidth"
        description="Stretch the cells to the available width."
        demos={[{ label: "Full width code", props: { fullWidth: true } }]}
      />
      <section data-kx-input-otp-section="controlled">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Controlled and completed
        </h2>
        <DemoCard
          label="Controlled code"
          description="onChange updates the owner; onComplete reports a filled code, without automatically submitting a form."
        >
          <ControlledExample />
        </DemoCard>
        <ExampleCode
          code={[
            'import { useState } from "react";',
            IMPORT,
            "",
            "function ControlledExample() {",
            '  const [value, setValue] = useState("");',
            "  const [complete, setComplete] = useState(false);",
            "  return (",
            "    <>",
            '      <Input.OTP aria-label="Controlled code" value={value}',
            "        onChange={(next) => { setValue(next); setComplete(false); }}",
            "        onComplete={() => setComplete(true)} />",
            '      <div role="status">{complete ? "Code complete" : "Enter the six-digit code"}</div>',
            "    </>",
            "  );",
            "}",
          ].join("\n")}
        />
      </section>
      <PropsTable
        title="Input.OTP props"
        rows={OTP_PROPS}
        description="The visual cells represent one native form control. Code order stays left to right inside RTL layouts; you can paste a full or partial code, select, move with arrows, and use native Backspace and Delete. Provide a label for the field."
      />
    </Stack>
  );
}
