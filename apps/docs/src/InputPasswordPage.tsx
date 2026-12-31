import { useState } from "react";
import { Box, Flex, Input, Stack } from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import { PropsTable, type PropRow } from "./components/PropsTable";
import { INPUT_PROPS, InputPlayground } from "./InputPage";

const PASSWORD_PROPS: readonly PropRow[] = [
  [
    "showCapsLockWarning",
    "boolean",
    "true",
    "Show an amber warning icon beside the visibility control and an anchored Caps Lock message while focused. Turning Caps Lock off or leaving the field hides the warning without changing field height.",
  ],
  [
    "showStrength",
    "boolean",
    "false",
    "Show an approximate local estimate (Weak, Medium or Strong; Not rated when empty). Visual feedback only, not a security assessment or validation rule.",
  ],
  [
    "defaultVisible",
    "boolean",
    "false",
    "Initial visibility for an uncontrolled password. The user can toggle visibility afterward.",
  ],
  [
    "visible",
    "boolean",
    "Unset",
    "Controlled visibility. Takes precedence over defaultVisible; the owner must update it in response to onVisibleChange. Disabled fields remain masked.",
  ],
  [
    "onVisibleChange",
    "(visible: boolean) => void",
    "Unset",
    "Notifies the owner when the user activates the show/hide control.",
  ],
  ...INPUT_PROPS.filter(([prop]) => prop !== "type"),
];

function ControlledVisibilityExample() {
  const [visible, setVisible] = useState(false);
  return (
    <Input.Password
      aria-label="Controlled visibility password"
      visible={visible}
      onVisibleChange={setVisible}
      data-demo="controlled-visibility"
    />
  );
}

const CONTROLLED_VISIBILITY_CODE = [
  'import { useState } from "react";',
  'import { Input } from "@kreattix/react-ui";',
  "",
  "function ControlledVisibilityExample() {",
  "  const [visible, setVisible] = useState(false);",
  "  return (",
  "    <Input.Password",
  '      aria-label="Controlled visibility password"',
  "      visible={visible}",
  "      onVisibleChange={setVisible}",
  "    />",
  "  );",
  "}",
].join("\n");

export function InputPasswordPage() {
  return (
    <Stack gap={8}>
      <InputPlayground password />
      <section data-kx-input-password="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Password</h2>
        <DemoCard
          label="Input.Password"
          description="Starts masked and includes a built-in show/hide control. Type a sample value, then toggle visibility. Disabled passwords cannot be revealed; read-only passwords can be revealed without editing."
        >
          <Flex gap={4} wrap="wrap" align="start">
            <Stack gap={1} style={{ minWidth: 0, maxWidth: "100%" }}>
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                Default
              </Box>
              <Input.Password aria-label="Password input" data-demo="password" />
            </Stack>
            <Stack gap={1} style={{ minWidth: 0, maxWidth: "100%" }}>
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                Disabled
              </Box>
              <Input.Password
                aria-label="Disabled password"
                disabled
                defaultValue="example"
                data-demo="disabled"
              />
            </Stack>
            <Stack gap={1} style={{ minWidth: 0, maxWidth: "100%" }}>
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                Read-only
              </Box>
              <Input.Password
                aria-label="Read-only password"
                readOnly
                defaultValue="example"
                data-demo="readonly"
              />
            </Stack>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`import { Input } from "@kreattix/react-ui";\n\n<Input.Password aria-label="Password input" />\n<Input.Password aria-label="Disabled password" disabled defaultValue="example" />\n<Input.Password aria-label="Read-only password" readOnly defaultValue="example" />`}
        />
      </section>
      <section data-kx-input-password-capslock="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Caps Lock Warning</h2>
        <DemoCard
          label="Enabled by default"
          description="Focus either field, then press the real Caps Lock key or type with Caps Lock enabled. The default field shows an amber icon beside the eye and an automatic anchored message without changing the input height or border. Turning Caps Lock off or leaving the field hides both. The second field opts out."
        >
          <Flex gap={4} wrap="wrap" align="start">
            <Stack gap={1} style={{ minWidth: 0, maxWidth: "100%" }}>
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                Warning on
              </Box>
              <Input.Password aria-label="Caps Lock warning password" data-demo="capslock" />
            </Stack>
            <Stack gap={1} style={{ minWidth: 0, maxWidth: "100%" }}>
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                Warning off
              </Box>
              <Input.Password
                aria-label="Caps Lock warning off password"
                showCapsLockWarning={false}
                data-demo="capslock-off"
              />
            </Stack>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={`import { Input } from "@kreattix/react-ui";\n\n<Input.Password aria-label="Caps Lock warning password" />\n<Input.Password aria-label="Caps Lock warning off password" showCapsLockWarning={false} />`}
        />
      </section>
      <section data-kx-input-password-strength="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Password Strength</h2>
        <DemoCard
          label="Optional local estimate"
          description="Type a sample password to view the approximate strength estimate. It is a visual hint, not a guarantee of security or a replacement for password policy validation."
        >
          <Input.Password
            aria-label="Password strength example"
            showStrength
            data-demo="strength"
          />
        </DemoCard>
        <ExampleCode
          code={`import { Input } from "@kreattix/react-ui";\n\n<Input.Password aria-label="Password strength example" showStrength />`}
        />
      </section>
      <section data-kx-input-password-visibility="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Visibility</h2>
        <DemoCard
          label="Initial visibility"
          description="defaultVisible sets the initial state without taking ownership away from the built-in toggle."
        >
          <Input.Password
            aria-label="Initially visible password"
            defaultVisible
            data-demo="default-visible"
          />
        </DemoCard>
        <ExampleCode
          code={`import { Input } from "@kreattix/react-ui";\n\n<Input.Password aria-label="Initially visible password" defaultVisible />`}
        />
        <DemoCard
          label="Controlled visibility"
          description="visible is controlled by the owner. onVisibleChange reports a user toggle so the owner can accept the requested visibility change. The disabled field remains masked."
        >
          <ControlledVisibilityExample />
        </DemoCard>
        <ExampleCode code={CONTROLLED_VISIBILITY_CODE} />
      </section>
      <PropsTable
        title="Input.Password props"
        rows={PASSWORD_PROPS}
        description="Input.Password accepts the same props as Input, except type is managed internally by the visibility control. Passwords are masked by default unless initial or controlled visibility is supplied."
      />
    </Stack>
  );
}
