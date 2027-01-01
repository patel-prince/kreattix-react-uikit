import { useEffect, useRef, useState } from "react";
import { CreditCard, Lock, User } from "@kreattix/icons";
import {
  Box,
  Button,
  ComponentDefaultsProvider,
  Drawer,
  Flex,
  Input,
  Modal,
  Stack,
  Tabs,
  type TabsColor,
  type TabsListProps,
  type TabsProps,
  type TabsSelection,
  type TabsVariant,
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

const VARIANTS: TabsVariant[] = [
  "underline",
  "soft",
  "pill",
  "enclosed",
  "enclosed-soft",
  "segmented",
];
const VARIANT_DESCRIPTION: Record<TabsVariant, string> = {
  underline: "Minimal moving line beneath the selected tab.",
  soft: "Soft filled selection with the same moving line.",
  pill: "Rounded individual selections within a shared surface.",
  enclosed: "Outlined selected tab seamlessly joins the panel.",
  "enclosed-soft": "Enclosed tab with a tinted selected background.",
  segmented: "A sliding filled indicator inside a shared track.",
};
const COLORS: TabsColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES = ["sm", "md", "lg"] as const;
const RADII = ["none", "sm", "md", "lg", "full"] as const;
const BUTTON_DEFAULTS = {
  Button: { defaultProps: { textColor: "default" } },
  IconButton: { defaultProps: { textColor: "default" } },
} as const;

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "color", options: COLORS },
      { key: "size", options: SIZES },
      { key: "radius", options: RADII },
    ],
  },
  {
    label: "Layout",
    fields: [
      { key: "orientation", options: ["horizontal", "vertical"] },
      { key: "fullWidth", options: [true, false] },
      { key: "align", options: ["start", "center", "end"] },
      { key: "overflow", options: ["scroll", "wrap"] },
      { key: "dir", options: ["ltr", "rtl"] },
    ],
  },
  {
    label: "Behavior",
    fields: [
      { key: "activateOnFocus", options: [true, false] },
      { key: "loopFocus", options: [true, false] },
      { key: "scrollToActive", options: [true, false] },
      { key: "keepMounted", options: [true, false] },
    ],
  },
].map((g) => ({ ...g, fields: g.fields.map((f) => ({ ...f, responsive: false })) }));

function split(state: PlaygroundState) {
  const root: PlaygroundState = {},
    list: PlaygroundState = {},
    panel: PlaygroundState = {};
  for (const [key, value] of Object.entries(state)) {
    if (["align", "overflow", "activateOnFocus", "loopFocus", "scrollToActive"].includes(key))
      list[key] = value;
    else if (key === "keepMounted") panel[key] = value;
    else root[key] = value;
  }
  return { root, list, panel };
}
function attr(state: PlaygroundState) {
  const value = jsxProps(state);
  return value ? " " + value : "";
}

function DemoTabs({
  root = {},
  list = {},
  panel = {},
}: {
  root?: Partial<TabsProps>;
  list?: Partial<TabsListProps>;
  panel?: { keepMounted?: boolean };
}) {
  return (
    <Tabs defaultValue="account" {...root}>
      <Tabs.List aria-label="Account sections" {...list}>
        <Tabs.Tab value="account">Account</Tabs.Tab>
        <Tabs.Tab value="security">Security</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="account" {...panel}>
        Manage your profile and preferences.
      </Tabs.Panel>
      <Tabs.Panel value="security" {...panel}>
        Manage your password and sign-in.
      </Tabs.Panel>
      <Tabs.Panel value="billing" {...panel}>
        Manage invoices and payments.
      </Tabs.Panel>
    </Tabs>
  );
}
function demoCode(
  root: PlaygroundState = {},
  list: PlaygroundState = {},
  panel: PlaygroundState = {},
) {
  return [
    'import { Tabs } from "@kreattix/react-ui";',
    "",
    '<Tabs defaultValue="account"' + attr(root) + ">",
    '  <Tabs.List aria-label="Account sections"' + attr(list) + ">",
    '    <Tabs.Tab value="account">Account</Tabs.Tab>',
    '    <Tabs.Tab value="security">Security</Tabs.Tab>',
    '    <Tabs.Tab value="billing">Billing</Tabs.Tab>',
    "  </Tabs.List>",
    '  <Tabs.Panel value="account"' +
      attr(panel) +
      ">Manage your profile and preferences.</Tabs.Panel>",
    '  <Tabs.Panel value="security"' +
      attr(panel) +
      ">Manage your password and sign-in.</Tabs.Panel>",
    '  <Tabs.Panel value="billing"' + attr(panel) + ">Manage invoices and payments.</Tabs.Panel>",
    "</Tabs>",
  ].join("\n");
}

const ROOT_PROPS: readonly PropRow[] = [
  [
    "value / defaultValue",
    "TabsSelection (string | number | null)",
    "Unset / implicit 0",
    "Controlled / initial selection. Null means no active tab.",
  ],
  [
    "onValueChange",
    "(value, eventDetails) => void",
    "Unset",
    "Selection callback. User-triggered changes are cancellable; automatic fallback can return null.",
  ],
  [
    "variant",
    "TabsVariant",
    "underline",
    "Underline, soft, pill, enclosed, enclosed-soft, segmented.",
  ],
  [
    "color",
    "TabsColor",
    "Unset (neutral)",
    "Semantic active tone; indicator uses the selected accent and text remains readable.",
  ],
  ["size", "'sm' | 'md' | 'lg'", "md", "Tab padding, height and typography."],
  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "md", "Corners on applicable variants."],
  [
    "orientation",
    "'horizontal' | 'vertical'",
    "horizontal",
    "List and panel layout, plus keyboard direction.",
  ],
  [
    "fullWidth",
    "boolean",
    "false",
    "Horizontal tabs share available space; overflow remains scrollable.",
  ],
  ["dir", "'ltr' | 'rtl'", "Inherited", "Reading direction and logical keyboard navigation."],
  ["className / style / ref", "Base UI div props", "Unset", "Root customization and ref."],
];
const LIST_PROPS: readonly PropRow[] = [
  [
    "addable / onAdd",
    "boolean / (event) => void",
    "false / unset",
    "Show an accessible add control alongside the tablist; the caller adds a tab.",
  ],
  [
    "addLabel / addDisabled",
    "string / boolean",
    "Add tab / false",
    "Name and optional disabled state of the add button.",
  ],
  [
    "overflow",
    "scroll | wrap",
    "scroll",
    "Scroll horizontally or wrap onto additional rows. Vertical lists always scroll.",
  ],
  ["aria-label / aria-labelledby", "string", "Unset", "Accessible name for this set of tabs."],
  [
    "align",
    "'start' | 'center' | 'end'",
    "start",
    "Alignment along the list axis; safely falls back when overflowing.",
  ],
  [
    "activateOnFocus",
    "boolean",
    "false",
    "Automatic selection on arrow navigation; otherwise Enter/Space selects.",
  ],
  ["loopFocus", "boolean", "true", "Wrap arrow navigation at ends."],
  [
    "scrollToActive",
    "boolean",
    "true",
    "Keep selection visible in the list without moving external scrolling containers.",
  ],
  ["className / style / ref", "Base UI div props", "Unset", "Style and reference the tablist."],
];
const TAB_PROPS: readonly PropRow[] = [
  [
    "closable / onClose",
    "boolean / (value, event) => void",
    "false / unset",
    "Close with a sibling close button or Delete. The caller updates its data and selection.",
  ],
  ["closeLabel", "string", "Close + tab label", "Accessible name for the close button."],
  ["value", "TabsValue (string | number)", "Required", "Unique value matching a Tabs.Panel."],
  ["disabled", "boolean", "false", "Skip selection and keyboard navigation."],
  ["icon / endIcon", "ReactNode", "Unset", "Decorative leading/trailing icons."],
  ["children", "ReactNode", "Unset", "Tab content, including an optional badge/label."],
  ["aria-label", "string", "Unset", "Provide a name for an icon-only tab."],
  ["className / style / ref", "Base UI button props", "Unset", "Customize or reference the tab."],
];
const PANEL_PROPS: readonly PropRow[] = [
  ["value", "TabsValue (string | number)", "Required", "Corresponds to the associated tab."],
  [
    "keepMounted",
    "boolean",
    "false",
    "Keep hidden panel mounted to preserve form or widget state.",
  ],
  ["children", "ReactNode", "Unset", "Panel content."],
  ["className / style / ref", "Base UI div props", "Unset", "Panel customization."],
];

function Controlled() {
  const [value, setValue] = useState<TabsSelection>("account");
  return (
    <Stack gap={2}>
      <Flex gap={2} wrap="wrap">
        <Button size="sm" variant="outline" onClick={() => setValue("security")}>
          Select security
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue(null)}>
          Clear selection
        </Button>
      </Flex>
      <DemoTabs root={{ value, onValueChange: setValue }} />
    </Stack>
  );
}

function Nested() {
  return (
    <Tabs defaultValue="outer" variant="pill" size="lg" color="danger" fullWidth>
      <Tabs.List aria-label="Outer tabs">
        <Tabs.Tab value="outer">Settings</Tabs.Tab>
        <Tabs.Tab value="other">Activity</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="outer">
        <Tabs defaultValue="one" size="sm" color="success" variant="underline">
          <Tabs.List aria-label="Inner tabs">
            <Tabs.Tab value="one">Profile</Tabs.Tab>
            <Tabs.Tab value="two">Preferences</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="one">Profile settings</Tabs.Panel>
          <Tabs.Panel value="two">Preference settings</Tabs.Panel>
        </Tabs>
      </Tabs.Panel>
      <Tabs.Panel value="other">Activity log</Tabs.Panel>
    </Tabs>
  );
}
function OverflowTabs({ dir = "ltr" }: { dir?: "ltr" | "rtl" }) {
  return (
    <Tabs defaultValue={1} color="primary" dir={dir}>
      <Tabs.List aria-label="Scrollable tabs">
        {Array.from({ length: 12 }, (_, i) => (
          <Tabs.Tab key={i} value={i + 1}>
            Section {i + 1}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {Array.from({ length: 12 }, (_, i) => (
        <Tabs.Panel key={i} value={i + 1}>
          Section {i + 1} content
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
function DynamicTabs() {
  const sequence = useRef(3);
  const [items, setItems] = useState([
    { id: "doc-1", label: "Document 1" },
    { id: "doc-2", label: "Document 2" },
  ]);
  const [value, setValue] = useState<TabsSelection>("doc-1");
  const selected = items.find((item) => item.id === value);
  const [draft, setDraft] = useState("");
  useEffect(() => setDraft(selected?.label ?? ""), [selected?.id, selected?.label]);
  function add() {
    const id = "doc-" + sequence.current;
    const label = "Document " + sequence.current++;
    setItems([...items, { id, label }]);
    setValue(id);
  }
  function close(id: string | number) {
    const index = items.findIndex((item) => item.id === id);
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    if (value === id) setValue(next[index]?.id ?? next[index - 1]?.id ?? null);
  }
  function rename() {
    if (!selected || !draft.trim()) return;
    setItems(items.map((item) => (item.id === value ? { ...item, label: draft.trim() } : item)));
  }
  return (
    <Stack gap={3}>
      <Tabs value={value} onValueChange={setValue} variant="enclosed" color="primary">
        <Tabs.List aria-label="Documents" addable onAdd={add} addLabel="Add document">
          {items.map((item) => (
            <Tabs.Tab key={item.id} value={item.id} closable onClose={close}>
              {item.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {items.map((item) => (
          <Tabs.Panel key={item.id} value={item.id}>
            {item.label} content
          </Tabs.Panel>
        ))}
      </Tabs>
      {items.length === 0 && (
        <Box as="p" color="muted">
          No documents. Add a tab to begin.
        </Box>
      )}
      {selected && (
        <Flex gap={2} wrap="wrap">
          <Input
            aria-label="Rename tab"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button size="sm" variant="outline" disabled={!draft.trim()} onClick={rename}>
            Rename selected tab
          </Button>
        </Flex>
      )}
    </Stack>
  );
}

function OverlayExamples() {
  const [modal, setModal] = useState(false),
    [drawer, setDrawer] = useState(false);
  return (
    <Flex gap={2} wrap="wrap">
      <Button variant="outline" onClick={() => setModal(true)}>
        Tabs in Modal
      </Button>
      <Button variant="outline" onClick={() => setDrawer(true)}>
        Tabs in Drawer
      </Button>
      <Modal title="Modal with tabs" size="sm" open={modal} onOpenChange={setModal}>
        <OverflowTabs />
      </Modal>
      <Drawer title="Drawer with tabs" size="sm" open={drawer} onOpenChange={setDrawer}>
        <OverflowTabs />
      </Drawer>
    </Flex>
  );
}

export function TabsPage() {
  return (
    <ComponentDefaultsProvider components={BUTTON_DEFAULTS}>
      <Stack gap={8}>
        <section data-kx-tabs-playground="">
          <h2>Playground</h2>
          <LayoutPlayground
            name="Tabs"
            groups={GROUPS}
            defaults={{}}
            labels={["Tabs"]}
            description="Change appearance, layout and keyboard activation. Reset restores the documented default."
            renderPreview={(state) => {
              const { root, list, panel } = split(state);
              return (
                <Box p={4} style={{ minHeight: 180, minWidth: 0 }}>
                  <DemoTabs
                    root={root as Partial<TabsProps>}
                    list={list as Partial<TabsListProps>}
                    panel={panel as { keepMounted?: boolean }}
                  />
                </Box>
              );
            }}
            formatCode={(_, __, state) => {
              const { root, list, panel } = split(state);
              return demoCode(root, list, panel);
            }}
          />
        </section>
        <section data-kx-tabs-variants="">
          <h2>Six variants</h2>
          <Stack gap={3}>
            {VARIANTS.map((variant) => (
              <DemoCard
                key={variant}
                label={variant}
                data-demo={variant}
                description={VARIANT_DESCRIPTION[variant]}
              >
                <DemoTabs root={{ variant }} />
                <ExampleCode code={demoCode({ variant })} />
              </DemoCard>
            ))}
          </Stack>
        </section>
        <section data-kx-tabs-colors="">
          <h2>Semantic colors</h2>
          <Stack gap={3}>
            {COLORS.map((color) => (
              <DemoCard key={color} label={color} data-demo={color}>
                <DemoTabs root={{ color }} />
                <ExampleCode code={demoCode({ color })} />
              </DemoCard>
            ))}
          </Stack>
        </section>
        <section data-kx-tabs-examples="">
          <h2>Examples and edge cases</h2>
          <Stack gap={3}>
            <DemoCard label="Three sizes" data-demo="sizes">
              <Stack gap={2}>
                {SIZES.map((size) => (
                  <DemoTabs key={size} root={{ size, variant: "pill" }} />
                ))}
              </Stack>
              <ExampleCode
                code={SIZES.map((size) => demoCode({ size, variant: "pill" })).join("\n\n")}
              />
            </DemoCard>
            <DemoCard label="Full width and alignment" data-demo="alignment">
              <Stack gap={3}>
                <DemoTabs root={{ fullWidth: true, variant: "segmented" }} />
                <DemoTabs list={{ align: "end" }} />
              </Stack>
              <ExampleCode
                code={
                  demoCode({ fullWidth: true, variant: "segmented" }) +
                  "\n\n" +
                  demoCode({}, { align: "end" })
                }
              />
            </DemoCard>
            <DemoCard label="Icons, disabled tab and accessibility" data-demo="icons">
              <Tabs defaultValue="profile" variant="soft" color="primary">
                <Tabs.List aria-label="Settings">
                  <Tabs.Tab value="profile" icon={<User />}>
                    Profile
                  </Tabs.Tab>
                  <Tabs.Tab value="security" icon={<Lock />}>
                    Security
                  </Tabs.Tab>
                  <Tabs.Tab value="billing" icon={<CreditCard />} disabled>
                    Billing
                  </Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="profile">Profile content</Tabs.Panel>
                <Tabs.Panel value="security">Security content</Tabs.Panel>
              </Tabs>
              <ExampleCode
                code={`<Tabs defaultValue="profile" variant="soft" color="primary">
  <Tabs.List aria-label="Settings">
    <Tabs.Tab value="profile" icon={<User />}>Profile</Tabs.Tab>
    <Tabs.Tab value="security" icon={<Lock />}>Security</Tabs.Tab>
    <Tabs.Tab value="billing" icon={<CreditCard />} disabled>Billing</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="profile">Profile content</Tabs.Panel>
  <Tabs.Panel value="security">Security content</Tabs.Panel>
</Tabs>`}
              />
            </DemoCard>
            <DemoCard label="Vertical and RTL" data-demo="orientation">
              <Stack gap={3}>
                <DemoTabs
                  root={{ orientation: "vertical", variant: "underline", color: "primary" }}
                />
                <DemoTabs root={{ orientation: "vertical", variant: "enclosed", dir: "rtl" }} />
                <DemoTabs root={{ dir: "rtl", variant: "segmented", color: "success" }} />
              </Stack>
              <ExampleCode
                code={
                  demoCode({ orientation: "vertical", variant: "underline", color: "primary" }) +
                  "\n\n" +
                  demoCode({ orientation: "vertical", variant: "enclosed", dir: "rtl" }) +
                  "\n\n" +
                  demoCode({ dir: "rtl", variant: "segmented", color: "success" })
                }
              />
            </DemoCard>
            <DemoCard label="Controlled selection and null" data-demo="controlled">
              <Controlled />
              <ExampleCode
                code={`const [value, setValue] = useState<TabsSelection>("account");
<Button size="sm" variant="outline" onClick={() => setValue("security")}>Select security</Button>
<Button size="sm" variant="outline" onClick={() => setValue(null)}>Clear selection</Button>
<Tabs value={value} onValueChange={setValue}>
  <Tabs.List aria-label="Account sections">
    <Tabs.Tab value="account">Account</Tabs.Tab>
    <Tabs.Tab value="security">Security</Tabs.Tab>
    <Tabs.Tab value="billing">Billing</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="account">Manage your profile and preferences.</Tabs.Panel>
  <Tabs.Panel value="security">Manage your password and sign-in.</Tabs.Panel>
  <Tabs.Panel value="billing">Manage invoices and payments.</Tabs.Panel>
</Tabs>`}
              />
            </DemoCard>
            <DemoCard label="Automatic activation and no loop" data-demo="activation">
              <DemoTabs list={{ activateOnFocus: true, loopFocus: false }} />
              <ExampleCode code={demoCode({}, { activateOnFocus: true, loopFocus: false })} />
            </DemoCard>
            <DemoCard
              label="Keep mounted form fields"
              data-demo="keep-mounted"
              description="Switch tabs and return; the entered value is preserved when keepMounted is enabled."
            >
              <Tabs defaultValue="form">
                <Tabs.List aria-label="Form sections">
                  <Tabs.Tab value="form">Form</Tabs.Tab>
                  <Tabs.Tab value="preview">Preview</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="form" keepMounted>
                  <Input aria-label="Project name" placeholder="Project name" />
                </Tabs.Panel>
                <Tabs.Panel value="preview">Preview content</Tabs.Panel>
              </Tabs>
              <ExampleCode
                code={`<Tabs defaultValue="form">
  <Tabs.List aria-label="Form sections">
    <Tabs.Tab value="form">Form</Tabs.Tab>
    <Tabs.Tab value="preview">Preview</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="form" keepMounted><Input aria-label="Project name" placeholder="Project name" /></Tabs.Panel>
  <Tabs.Panel value="preview">Preview content</Tabs.Panel>
</Tabs>`}
              />
            </DemoCard>
            <DemoCard
              label="Scrollable tabs"
              data-demo="overflow"
              description="Long tab strips scroll locally; keyboard and controlled changes reveal the selected tab."
            >
              <Box style={{ maxWidth: 360 }}>
                <OverflowTabs />
              </Box>
              <ExampleCode
                code={`<Box style={{ maxWidth: 360 }}>
  <Tabs defaultValue={1} color="primary">
    <Tabs.List aria-label="Scrollable tabs">
      {Array.from({ length: 12 }, (_, i) => <Tabs.Tab key={i} value={i + 1}>Section {i + 1}</Tabs.Tab>)}
    </Tabs.List>
    {Array.from({ length: 12 }, (_, i) => <Tabs.Panel key={i} value={i + 1}>Section {i + 1} content</Tabs.Panel>)}
  </Tabs>
</Box>`}
              />
            </DemoCard>
            <DemoCard
              label="Wrapped tab rows"
              data-demo="wrap"
              description="Choose wrap to move tabs onto new rows. The active indicator follows the selected tab, not the bottom of the whole strip."
            >
              <Box style={{ maxWidth: 310 }}>
                <Tabs defaultValue={1} color="primary" variant="soft">
                  <Tabs.List aria-label="Wrapped tabs" overflow="wrap">
                    {Array.from({ length: 8 }, (_, i) => (
                      <Tabs.Tab key={i} value={i + 1}>
                        Section {i + 1}
                      </Tabs.Tab>
                    ))}
                  </Tabs.List>
                  {Array.from({ length: 8 }, (_, i) => (
                    <Tabs.Panel key={i} value={i + 1}>
                      Section {i + 1} content
                    </Tabs.Panel>
                  ))}
                </Tabs>
              </Box>
              <ExampleCode
                code={`<Box style={{ maxWidth: 310 }}>
  <Tabs defaultValue={1} color="primary" variant="soft">
    <Tabs.List aria-label="Wrapped tabs" overflow="wrap">
      {Array.from({ length: 8 }, (_, i) => <Tabs.Tab key={i} value={i + 1}>Section {i + 1}</Tabs.Tab>)}
    </Tabs.List>
    {Array.from({ length: 8 }, (_, i) => <Tabs.Panel key={i} value={i + 1}>Section {i + 1} content</Tabs.Panel>)}
  </Tabs>
</Box>`}
              />
            </DemoCard>
            <DemoCard
              label="Nested Tabs"
              data-demo="nested"
              description="The inner tabs have their own variant, size, orientation and color."
            >
              <Nested />
              <ExampleCode
                code={`<Tabs defaultValue="outer" variant="pill" size="lg" color="danger" fullWidth>
  <Tabs.List aria-label="Outer tabs">
    <Tabs.Tab value="outer">Settings</Tabs.Tab><Tabs.Tab value="other">Activity</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="outer">
    <Tabs defaultValue="one" size="sm" color="success" variant="underline">
      <Tabs.List aria-label="Inner tabs"><Tabs.Tab value="one">Profile</Tabs.Tab><Tabs.Tab value="two">Preferences</Tabs.Tab></Tabs.List>
      <Tabs.Panel value="one">Profile settings</Tabs.Panel><Tabs.Panel value="two">Preference settings</Tabs.Panel>
    </Tabs>
  </Tabs.Panel>
  <Tabs.Panel value="other">Activity log</Tabs.Panel>
</Tabs>`}
              />
            </DemoCard>
            <DemoCard
              label="Closable and dynamic tabs"
              data-demo="dynamic"
              description="Add a new tab with +, close with × or Delete on a focused tab, and rename via controlled state. Selection moves safely to a neighbor; the add control remains when all tabs close."
            >
              <DynamicTabs />
              <ExampleCode
                code={`const sequence = useRef(3);
const [items, setItems] = useState([{ id: "doc-1", label: "Document 1" }, { id: "doc-2", label: "Document 2" }]);
const [value, setValue] = useState<TabsSelection>("doc-1");
const selected = items.find(item => item.id === value);
const [draft, setDraft] = useState("");
useEffect(() => setDraft(selected?.label ?? ""), [selected?.id, selected?.label]);

function add() {
  const id = "doc-" + sequence.current;
  const label = "Document " + sequence.current++;
  setItems([...items, { id, label }]);
  setValue(id);
}
function close(id: string | number) {
  const index = items.findIndex(item => item.id === id);
  const next = items.filter(item => item.id !== id);
  setItems(next);
  if (value === id) setValue(next[index]?.id ?? next[index - 1]?.id ?? null);
}
function rename() {
  if (!selected || !draft.trim()) return;
  setItems(items.map(item => item.id === value ? { ...item, label: draft.trim() } : item));
}
<Tabs value={value} onValueChange={setValue} variant="enclosed" color="primary">
  <Tabs.List aria-label="Documents" addable onAdd={add} addLabel="Add document">
    {items.map(item => (
      <Tabs.Tab key={item.id} value={item.id} closable onClose={close}>{item.label}</Tabs.Tab>
    ))}
  </Tabs.List>
  {items.map(item => <Tabs.Panel key={item.id} value={item.id}>{item.label} content</Tabs.Panel>)}
</Tabs>
{items.length === 0 && <p>No documents. Add a tab to begin.</p>}
{selected && <Flex gap={2} wrap="wrap">
  <Input aria-label="Rename tab" value={draft} onChange={event => setDraft(event.target.value)} />
  <Button size="sm" variant="outline" disabled={!draft.trim()} onClick={rename}>Rename selected tab</Button>
</Flex>}`}
              />
            </DemoCard>
            <DemoCard
              label="Tabs inside Modal and Drawer"
              data-demo="overlays"
              description="The tab strip remains scrollable inside narrow existing overlays."
            >
              <OverlayExamples />
              <ExampleCode
                code={`const [modal, setModal] = useState(false);
const [drawer, setDrawer] = useState(false);
const OverflowTabs = () => (
  <Tabs defaultValue={1} color="primary">
    <Tabs.List aria-label="Scrollable tabs">
      {Array.from({ length: 12 }, (_, i) => <Tabs.Tab key={i} value={i + 1}>Section {i + 1}</Tabs.Tab>)}
    </Tabs.List>
    {Array.from({ length: 12 }, (_, i) => <Tabs.Panel key={i} value={i + 1}>Section {i + 1} content</Tabs.Panel>)}
  </Tabs>
);
<Button variant="outline" onClick={() => setModal(true)}>Tabs in Modal</Button>
<Button variant="outline" onClick={() => setDrawer(true)}>Tabs in Drawer</Button>
<Modal title="Modal with tabs" size="sm" open={modal} onOpenChange={setModal}><OverflowTabs /></Modal>
<Drawer title="Drawer with tabs" size="sm" open={drawer} onOpenChange={setDrawer}><OverflowTabs /></Drawer>`}
              />
            </DemoCard>
          </Stack>
        </section>
        <PropsTable
          title="Tabs Props"
          rows={ROOT_PROPS}
          description="Selection, appearance and orientation."
        />
        <PropsTable
          title="Tabs.List Props"
          rows={LIST_PROPS}
          description="Accessible tab grouping, focus activation and scrolling."
        />
        <PropsTable
          title="Tabs.Tab Props"
          rows={TAB_PROPS}
          description="Individual tab values, disabled state and decorative icons."
        />
        <PropsTable
          title="Tabs.Panel Props"
          rows={PANEL_PROPS}
          description="Linked panels and state preservation."
        />
        <DemoCard label="Accessibility">
          <Box as="p" color="muted">
            Tabs switch between related sections. Arrow keys navigate; Enter or Space activates by
            default. Use activateOnFocus for automatic selection when content is ready. Each list
            should have an accessible label; each enabled tab must have a matching panel. Use
            explicit defaultValue for reliable SSR when some tabs are disabled.
          </Box>
        </DemoCard>
      </Stack>
    </ComponentDefaultsProvider>
  );
}
