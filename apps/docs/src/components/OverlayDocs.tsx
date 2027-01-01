import { useRef, useState } from "react";
import {
  Button,
  ComponentDefaultsProvider,
  Drawer,
  Field,
  Flex,
  Form,
  Input,
  Modal,
  Stack,
  Tabs,
  Text,
  type DrawerProps,
  type ModalProps,
} from "@kreattix/react-ui";
import { Close } from "@kreattix/icons";
import { DemoCard } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
import { LayoutPlayground, type PlaygroundGroup, type PlaygroundState } from "./LayoutPlayground";
import { PropsTable, type PropRow } from "./PropsTable";

const SIZES = ["sm", "md", "lg", "xl", "full"] as const;
const PLACEMENTS = ["right", "left", "top", "bottom"] as const;
const DEFAULTS = {};
const BUTTON_DEFAULTS = {
  Button: { defaultProps: { textColor: "default" } },
  IconButton: { defaultProps: { textColor: "default" } },
} as const;

function groups(name: "Modal" | "Drawer"): PlaygroundGroup[] {
  return [
    {
      label: "Appearance",
      fields: [
        { key: "size", options: SIZES },
        ...(name === "Modal"
          ? [
              { key: "radius", options: ["none", "sm", "md", "lg", "full"] },
              { key: "centered", options: [true, false] },
            ]
          : [{ key: "placement", options: PLACEMENTS }]),
        { key: "divided", options: [true, false] },
      ],
    },
    {
      label: "Behavior",
      fields: [
        { key: "closable", options: [true, false] },
        { key: "closeOnBackdropClick", options: [true, false] },
        { key: "closeOnEscape", options: [true, false] },
        ...(name === "Drawer" ? [{ key: "swipeToClose", options: [true, false] }] : []),
        { key: "keepMounted", options: [true, false] },
        { key: "modal", options: [true, false, "trap-focus"] },
      ],
    },
  ].map((group) => ({
    ...group,
    fields: group.fields.map((field) => ({ ...field, responsive: false })),
  }));
}

const COMMON_PROPS: readonly PropRow[] = [
  ["open", "boolean", "Uncontrolled", "Controlled open state."],
  ["defaultOpen", "boolean", "false", "Initial uncontrolled state."],
  [
    "trigger",
    "ReactElement",
    "Unset",
    "Optional Base UI connected trigger; supports focus restoration.",
  ],
  [
    "onOpenChange",
    "(open, details) => void",
    "Unset",
    "Change reason and cancel() are available. Cancel before updating controlled state.",
  ],
  [
    "onOpenChangeComplete",
    "(open: boolean) => void",
    "Unset",
    "Runs after the opening or closing animation completes.",
  ],
  [
    "onOpen / onClose",
    "() => void",
    "Unset",
    "Accepted open or close requests; not an animation completion callback.",
  ],
  ["title", "ReactNode", "Unset", "Visible title and accessible name."],
  ["description", "ReactNode", "Unset", "Accessible description."],
  ["footer", "ReactNode", "Unset", "Sticky footer actions; wraps on narrow screens."],
  ["size", "'sm' | 'md' | 'lg' | 'xl' | 'full'", "'md'", "Responsive overlay size."],
  [
    "closable",
    "boolean",
    "true",
    "Show the built-in close button. Keep another accessible way to exit.",
  ],
  [
    "closeIcon",
    "ReactNode",
    "Default X",
    "Decorative icon inside the close button. Existing Button, IconButton and native button usage remains supported.",
  ],
  [
    "closeButton",
    "ReactElement",
    "Unset",
    "Custom close control; forwards Base UI props and ref to a button.",
  ],
  [
    "closeLabel",
    "string",
    "Close modal / drawer",
    "Localized accessible label for the close control.",
  ],
  [
    "closeOnBackdropClick",
    "boolean",
    "true",
    "Allow outside dismissal (also outside focus in non-modal mode).",
  ],
  ["closeOnEscape", "boolean", "true", "Allow Escape dismissal."],
  ["divided", "boolean", "true", "Show header and footer separators."],
  ["keepMounted", "boolean", "false", "Preserve descendant state while closed and hidden."],
  [
    "modal",
    "boolean | 'trap-focus'",
    "true",
    "Modal interaction and scroll lock; trap-focus keeps focus inside without locking document scroll.",
  ],
  [
    "initialFocus / finalFocus",
    "boolean | RefObject | function",
    "Base UI default",
    "Customize initial and returned focus.",
  ],
  [
    "aria-label / aria-labelledby / aria-describedby",
    "string",
    "Auto",
    "Override accessible naming or description.",
  ],
  ["popupRef", "Ref<HTMLDivElement>", "Unset", "Access the popup element."],
  ["className / style", "string / style", "Unset", "Customize popup styling."],
  ["children", "ReactNode", "Unset", "Scrollable dialog content."],
  [
    "actionsRef / handle / triggerId / defaultTriggerId",
    "Base UI Dialog.Root props",
    "Unset",
    "Advanced Base UI lifecycle and external trigger integration.",
  ],
];

function StackedOverlayExample({ name, level = 1 }: { name: "Modal" | "Drawer"; level?: number }) {
  const Overlay = name === "Modal" ? Modal : Drawer;
  return (
    <Overlay
      trigger={
        <Button variant="outline">
          {level === 1 ? `Start ${name} stack` : `Open ${name} level ${level}`}
        </Button>
      }
      title={`${name} level ${level}`}
      description="Each new overlay opens above the previous one."
      footer={<Overlay.Close render={<Button>Close level {level}</Button>} />}
    >
      <Stack gap={3}>
        <Text>Level {level}. Open either overlay to go deeper. Closing returns to this level.</Text>
        <Flex gap={2} wrap="wrap">
          <StackedOverlayExample name="Modal" level={level + 1} />
          <StackedOverlayExample name="Drawer" level={level + 1} />
        </Flex>
      </Stack>
    </Overlay>
  );
}

function PlaygroundPreview({ name, state }: { name: "Modal" | "Drawer"; state: PlaygroundState }) {
  const Overlay = name === "Modal" ? Modal : Drawer;
  const [open, setOpen] = useState(false);
  const title = name === "Modal" ? "Confirm action" : "Workspace settings";
  return (
    <Flex align="center" justify="center" style={{ minHeight: 160 }}>
      <Button onClick={() => setOpen(true)}>Open {name}</Button>
      <Overlay
        {...(state as ModalProps & DrawerProps)}
        open={open}
        onOpenChange={setOpen}
        title={title}
        description="Review the details before continuing."
        footer={
          <>
            <Overlay.Close
              render={
                <Button variant="ghost" color="neutral">
                  Cancel
                </Button>
              }
            />
            <Overlay.Close render={<Button>Confirm</Button>} />
          </>
        }
      >
        <Text>Change your preferences or confirm an action.</Text>
      </Overlay>
    </Flex>
  );
}

function SettingsForm({ name }: { name: "Modal" | "Drawer" }) {
  const Overlay = name === "Modal" ? Modal : Drawer;
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");
  const initialFocus = useRef<HTMLInputElement>(null);
  return (
    <Stack gap={2}>
      <Overlay
        open={open}
        onOpenChange={setOpen}
        trigger={<Button variant="outline">Edit profile</Button>}
        title="Edit profile"
        description="Update your profile details."
        initialFocus={initialFocus}
        closeOnBackdropClick={false}
        footer={
          <>
            <Overlay.Close
              render={
                <Button variant="ghost" color="neutral">
                  Cancel
                </Button>
              }
            />
            <Button type="submit" form={name + "-profile-form"}>
              Save profile
            </Button>
          </>
        }
      >
        <Form
          id={name + "-profile-form"}
          initialValues={{ name: "" }}
          onFinish={(values) => {
            setSaved(String(values.name));
            setOpen(false);
          }}
        >
          <Field name="name" label="Name" required>
            <Input ref={initialFocus} placeholder="Your name" />
          </Field>
        </Form>
      </Overlay>
      {saved && <Text role="status">Saved: {saved}</Text>}
    </Stack>
  );
}

export function OverlayDocs({ name }: { name: "Modal" | "Drawer" }) {
  const Overlay = name === "Modal" ? Modal : Drawer;
  const Other = name === "Modal" ? Drawer : Modal;
  const title = name === "Modal" ? "Confirm action" : "Workspace settings";
  const openExample = (label: string, opts: ModalProps & DrawerProps = {}) => (
    <Overlay
      {...opts}
      trigger={<Button variant="outline">{label}</Button>}
      title={label}
      footer={<Overlay.Close render={<Button>Done</Button>} />}
    >
      Responsive overlay content.
    </Overlay>
  );
  const exampleCode = (
    label: string,
    attrs = "",
  ) => `<${name}${attrs ? " " + attrs : ""} trigger={<Button variant="outline">${label}</Button>} title="${label}"
  footer={<${name}.Close render={<Button>Done</Button>} />}>
  Responsive overlay content.
</${name}>`;
  const rows: PropRow[] = [
    ...COMMON_PROPS.map((row): PropRow =>
      name === "Drawer" && row[0] === "actionsRef / handle / triggerId / defaultTriggerId"
        ? [row[0], "Base UI Drawer.Root props", row[2], row[3]]
        : row,
    ),
    ...(name === "Modal"
      ? ([
          ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'lg'", "Popup corner radius."],
          [
            "centered",
            "boolean",
            "true",
            "Center vertically or align toward the top, within the viewport.",
          ],
        ] as PropRow[])
      : ([
          [
            "placement",
            "'right' | 'left' | 'top' | 'bottom'",
            "'right'",
            "Physical edge; left/right do not flip in RTL.",
          ],
        ] as PropRow[])),
  ];
  const [resetKey, setResetKey] = useState(0);
  return (
    <ComponentDefaultsProvider components={BUTTON_DEFAULTS}>
      <Stack gap={8}>
        <LayoutPlayground
          name={name}
          groups={groups(name)}
          defaults={DEFAULTS}
          labels={[]}
          description="Explore size, layout, dismissal behavior and available states."
          onReset={() => setResetKey((key) => key + 1)}
          renderPreview={(state) => <PlaygroundPreview key={resetKey} name={name} state={state} />}
          formatCode={(attrs) => `import { Button, ${name}, Text } from "@kreattix/react-ui";
import { useState } from "react";

const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>Open ${name}</Button>
<${name}${attrs ? " " + attrs : ""} open={open} onOpenChange={setOpen}
  title="${title}" description="Review the details before continuing."
  footer={<>
    <${name}.Close render={<Button variant="ghost" color="neutral">Cancel</Button>} />
    <${name}.Close render={<Button>Confirm</Button>} />
  </>}>
  <Text>Change your preferences or confirm an action.</Text>
</${name}>`}
        />
        <DemoCard label="Sizes" description="Each size is limited to available screen space.">
          <Flex gap={2} wrap="wrap">
            {SIZES.map((size) => (
              <div key={size}>{openExample(size, { size })}</div>
            ))}
          </Flex>
          <ExampleCode
            code={SIZES.map((size) => exampleCode(size, `size="${size}"`)).join("\n\n")}
          />
        </DemoCard>
        <DemoCard label={name === "Modal" ? "Position" : "Placement"}>
          <Flex gap={2} wrap="wrap">
            {name === "Modal" ? (
              <>
                {openExample("Centered")}
                {openExample("Top aligned", { centered: false })}
              </>
            ) : (
              PLACEMENTS.map((placement) => (
                <div key={placement}>{openExample(placement, { placement })}</div>
              ))
            )}
          </Flex>
          <ExampleCode
            code={
              name === "Modal"
                ? [exampleCode("Centered"), exampleCode("Top aligned", "centered={false}")].join(
                    "\n\n",
                  )
                : PLACEMENTS.map((p) => exampleCode(p, `placement="${p}"`)).join("\n\n")
            }
          />
        </DemoCard>
        <DemoCard label="Explicit dismissal only">
          {openExample("Protected action", {
            closeOnBackdropClick: false,
            closeOnEscape: false,
            ...(name === "Drawer" ? { swipeToClose: false } : {}),
            closable: false,
          })}
          <ExampleCode
            code={exampleCode(
              "Protected action",
              "closeOnBackdropClick={false} closeOnEscape={false} closable={false}" +
                (name === "Drawer" ? " swipeToClose={false}" : ""),
            )}
          />
        </DemoCard>
        <DemoCard label="Custom close control">
          <Flex gap={2} wrap="wrap">
            {openExample("Custom icon", { closeIcon: <Close /> })}
            {openExample("Custom button", {
              closeButton: (
                <Button variant="ghost" size="sm" color="neutral">
                  ESC
                </Button>
              ),
            })}
          </Flex>
          <ExampleCode
            code={[
              'import { Close } from "@kreattix/icons";',
              exampleCode("Custom icon", "closeIcon={<Close />}"),
              exampleCode(
                "Custom button",
                'closeButton={<Button variant="ghost" size="sm" color="neutral">ESC</Button>}',
              ),
            ].join("\n\n")}
          />
        </DemoCard>
        <DemoCard
          label="Long, scrollable content"
          description="Header and footer stay visible while only the body scrolls."
        >
          <Overlay
            trigger={<Button variant="outline">Open long content</Button>}
            title="Long content"
            size="lg"
            footer={<Overlay.Close render={<Button>Done</Button>} />}
          >
            <Stack gap={4}>
              {Array.from({ length: 40 }, (_, i) => (
                <Text key={i}>Section {i + 1}: Review the details for this workspace.</Text>
              ))}
            </Stack>
          </Overlay>
          <ExampleCode
            code={`<${name} trigger={<Button variant="outline">Open long content</Button>} title="Long content" size="lg"
  footer={<${name}.Close render={<Button>Done</Button>} />}>
  <Stack gap={4}>
    {Array.from({ length: 40 }, (_, i) => <Text key={i}>Section {i + 1}: Review the details for this workspace.</Text>)}
  </Stack>
</${name}>`}
          />
        </DemoCard>
        <DemoCard label="Form, validation and initial focus">
          <SettingsForm name={name} />
          <ExampleCode
            code={`const [open, setOpen] = useState(false);
const [saved, setSaved] = useState("");
const initialFocus = useRef<HTMLInputElement>(null);
<${name} open={open} onOpenChange={setOpen} trigger={<Button variant="outline">Edit profile</Button>}
  title="Edit profile" description="Update your profile details."
  initialFocus={initialFocus} closeOnBackdropClick={false}
  footer={<>
    <${name}.Close render={<Button variant="ghost" color="neutral">Cancel</Button>} />
    <Button type="submit" form="profile-form">Save profile</Button>
  </>}>
  <Form id="profile-form" initialValues={{ name: "" }} onFinish={(values) => { setSaved(String(values.name)); setOpen(false); }}>
    <Field name="name" label="Name" required><Input ref={initialFocus} placeholder="Your name" /></Field>
  </Form>
</${name}>
{saved && <Text role="status">Saved: {saved}</Text>}`}
          />
        </DemoCard>
        <DemoCard
          label="Recursive overlay stacking"
          description="Open as many Modal or Drawer levels as needed. The newest overlay and its backdrop always appear above earlier layers. Drawers shift only for additional Drawers, not Modals."
        >
          <StackedOverlayExample name={name} />
          <ExampleCode
            code={`function StackedOverlayExample({ name, level = 1 }: { name: "Modal" | "Drawer"; level?: number }) {
  const Overlay = name === "Modal" ? Modal : Drawer;
  return (
    <Overlay
      trigger={<Button variant="outline">{level === 1 ? \`Start \${name} stack\` : \`Open \${name} level \${level}\`}</Button>}
      title={\`\${name} level \${level}\`}
      description="Each new overlay opens above the previous one."
      footer={<Overlay.Close render={<Button>Close level {level}</Button>} />}
    >
      <Stack gap={3}>
        <Text>Level {level}. Open either overlay to go deeper. Closing returns to this level.</Text>
        <Flex gap={2} wrap="wrap">
          <StackedOverlayExample name="Modal" level={level + 1} />
          <StackedOverlayExample name="Drawer" level={level + 1} />
        </Flex>
      </Stack>
    </Overlay>
  );
}

<StackedOverlayExample name="${name}" />`}
          />
        </DemoCard>
        <DemoCard label="Tabs and nested overlays">
          <Overlay
            trigger={<Button variant="outline">Open tabbed settings</Button>}
            title="Tabbed settings"
            size="sm"
          >
            <Tabs defaultValue="general">
              <Tabs.List aria-label="Settings">
                <Tabs.Tab value="general">General</Tabs.Tab>
                <Tabs.Tab value="security">Security</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="general">Workspace details</Tabs.Panel>
              <Tabs.Panel value="security">
                <Other
                  trigger={<Button>Open nested overlay</Button>}
                  title="Nested confirmation"
                  footer={<Other.Close render={<Button>Close nested</Button>} />}
                >
                  Confirm the security changes.
                </Other>
              </Tabs.Panel>
            </Tabs>
          </Overlay>
          <ExampleCode
            code={`<${name} trigger={<Button variant="outline">Open tabbed settings</Button>} title="Tabbed settings" size="sm">
  <Tabs defaultValue="general">
    <Tabs.List aria-label="Settings">
      <Tabs.Tab value="general">General</Tabs.Tab>
      <Tabs.Tab value="security">Security</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="general">Workspace details</Tabs.Panel>
    <Tabs.Panel value="security">
      <${name === "Modal" ? "Drawer" : "Modal"} trigger={<Button>Open nested overlay</Button>} title="Nested confirmation"
        footer={<${name === "Modal" ? "Drawer" : "Modal"}.Close render={<Button>Close nested</Button>} />}>
        Confirm the security changes.
      </${name === "Modal" ? "Drawer" : "Modal"}>
    </Tabs.Panel>
  </Tabs>
</${name}>`}
          />
        </DemoCard>
        <DemoCard
          label="Accessibility"
          description="Provide a descriptive title or aria-label. Keep a keyboard-accessible close control. Use initialFocus and finalFocus where a workflow needs explicit focus. Both components honor reduced-motion preferences."
        >
          <Text color="muted">
            Focus is trapped by default, and restored when the overlay closes.
          </Text>
        </DemoCard>
        <PropsTable
          title={name + " Props"}
          rows={rows}
          description="Defaults match the component and playground."
        />
        <PropsTable
          title={name + " compound parts"}
          rows={[
            ["Header / Body / Footer", "div props", "Unset", "Reusable styled regions."],
            [
              "Close",
              "Base UI Dialog.Close props",
              "Button",
              "Close action inside the overlay. Use render to compose a Kreattix Button.",
            ],
          ]}
          description="Use the built-in title, description and footer for most cases."
        />
      </Stack>
    </ComponentDefaultsProvider>
  );
}
