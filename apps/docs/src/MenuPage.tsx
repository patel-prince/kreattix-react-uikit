import { useState } from "react";
import { Copy, Edit, MoreHorizontal, Settings, User } from "@kreattix/icons";
import {
  Box,
  Button,
  ComponentDefaultsProvider,
  Flex,
  IconButton,
  Menu,
  Stack,
  type MenuContentProps,
  type MenuItemColor,
  type MenuVariant,
  type MenuProps,
  type MenuTriggerProps,
  type MenuValue,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const SIDES = ["bottom", "top", "left", "right", "inline-start", "inline-end"] as const;
const COLORS: MenuItemColor[] = ["neutral", "primary", "success", "warning", "danger", "info"];
const PANEL_VARIANTS: MenuVariant[] = ["solid", "subtle"];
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
      { key: "variant", options: PANEL_VARIANTS },
      { key: "bg", options: COLORS },
      { key: "size", options: SIZES },
      { key: "itemColor", options: COLORS },
      { key: "radius", options: RADII },
      { key: "minWidth", numeric: true },
      { key: "maxWidth", numeric: true },
      { key: "maxHeight", numeric: true },
      { key: "matchTriggerWidth", options: [true, false] },
    ],
  },
  {
    label: "Placement",
    fields: [
      { key: "side", options: SIDES },
      { key: "align", options: ["start", "center", "end"] },
      { key: "sideOffset", numeric: true, allowNegative: true },
      { key: "alignOffset", numeric: true, allowNegative: true },
      { key: "dir", options: ["ltr", "rtl"] },
    ],
  },
  {
    label: "Behavior",
    fields: [
      { key: "modal", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "loopFocus", options: [true, false] },
      { key: "highlightItemOnHover", options: [true, false] },
      { key: "openOnHover", options: [true, false] },
      { key: "delay", numeric: true },
      { key: "closeDelay", numeric: true },
    ],
  },
].map((group) => ({
  ...group,
  fields: group.fields.map((field) => ({ ...field, responsive: false })),
}));

function split(state: PlaygroundState) {
  const root: PlaygroundState = {},
    trigger: PlaygroundState = {},
    content: PlaygroundState = {},
    item: PlaygroundState = {};
  for (const [key, value] of Object.entries(state)) {
    if (["dir", "modal", "disabled", "loopFocus", "highlightItemOnHover"].includes(key))
      root[key] = value;
    else if (["openOnHover", "delay", "closeDelay"].includes(key)) trigger[key] = value;
    else if (key === "itemColor") item.color = value;
    else content[key] = value;
  }
  return { root, trigger, content, item };
}
function attr(state: PlaygroundState) {
  const value = jsxProps(state);
  return value ? " " + value : "";
}

function BasicItems({ color }: { color?: MenuItemColor }) {
  return (
    <>
      <Menu.Group>
        <Menu.Label>Account</Menu.Label>
        <Menu.Item icon={<User />} shortcut="⌘P">
          Profile
        </Menu.Item>
        <Menu.Item color={color} icon={<Settings />} shortcut="⌘S">
          Settings
        </Menu.Item>
        <Menu.Item disabled>Billing</Menu.Item>
      </Menu.Group>
      <Menu.Separator />
      <Menu.Item danger>Delete account</Menu.Item>
    </>
  );
}
function basicCode(item: PlaygroundState) {
  return [
    "    <Menu.Group>",
    "      <Menu.Label>Account</Menu.Label>",
    '      <Menu.Item icon={<User />} shortcut="⌘P">Profile</Menu.Item>',
    '      <Menu.Item color={color} icon={<Settings />} shortcut="⌘S">Settings</Menu.Item>',
    "      <Menu.Item disabled>Billing</Menu.Item>",
    "    </Menu.Group>",
    "    <Menu.Separator />",
    "    <Menu.Item danger>Delete account</Menu.Item>",
  ]
    .join("\n")
    .replace("<Menu.Item color={color}", "<Menu.Item" + attr(item));
}

const ROOT_PROPS: readonly PropRow[] = [
  ["open", "boolean", "Unset", "Controlled visibility."],
  ["defaultOpen", "boolean", "false", "Initial uncontrolled visibility."],
  [
    "onOpenChange",
    "(open, details) => void",
    "Unset",
    "Open/close callback; details expose the reason.",
  ],
  ["disabled", "boolean", "false", "Disable menu interaction."],
  [
    "modal",
    "boolean",
    "true",
    "Restrict background pointer interaction when open; hover menus remain non-modal.",
  ],
  ["loopFocus", "boolean", "true", "Arrow navigation wraps at the end."],
  ["highlightItemOnHover", "boolean", "true", "Pointer hover highlights items."],
  [
    "dir",
    "'ltr' | 'rtl'",
    "Inherited",
    "Logical alignment, submenu direction, and keyboard navigation.",
  ],
];
const TRIGGER_PROPS: readonly PropRow[] = [
  [
    "children",
    "ReactElement",
    "Required",
    "One accessible trigger that forwards event props and ref.",
  ],
  ["disabled", "boolean", "false", "Disable that trigger."],
  [
    "openOnHover",
    "boolean",
    "false",
    "Also open when hovering; click and keyboard remain supported.",
  ],
  ["delay", "number", "100", "Hover open delay in milliseconds."],
  ["closeDelay", "number", "0", "Hover close delay in milliseconds."],
  ["id", "string", "Unset", "Optional trigger ID."],
];
const CONTENT_PROPS: readonly PropRow[] = [
  ["variant", "solid | subtle", "solid", "Solid uses the theme tone; subtle uses its light tint."],
  [
    "bg",
    "MenuBg",
    "neutral",
    "Panel background color; neutral solid preserves the original surface.",
  ],
  [
    "side",
    "MenuSide",
    "'bottom' / 'inline-end'",
    "Preferred placement; submenus default to logical inline-end and may flip.",
  ],
  ["align", "'start' | 'center' | 'end'", "'start'", "Logical alignment."],
  ["sideOffset / alignOffset", "number", "6 / 0", "Gap and alignment offset in pixels."],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Item sizing and typography."],
  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'", "Popup corners."],
  [
    "minWidth / maxWidth",
    "number | string",
    "180 / 360",
    "Popup width bounds; numbers are pixels, constrained by viewport.",
  ],
  [
    "maxHeight",
    "number | string",
    "320",
    "Scroll when too many items fit; constrained by available height.",
  ],
  ["matchTriggerWidth", "boolean", "false", "Try to match anchor width within the bounds."],
  ["aria-label", "string", "Unset", "Optional accessible name for the menu."],
  ["className / style", "string / CSSProperties", "Unset", "Customize popup."],
  [
    "classNames / styles",
    "Partial<Record<MenuPart, ...>>",
    "Unset",
    "Named positioner/popup overrides.",
  ],
];
const ITEM_PROPS: readonly PropRow[] = [
  ["children", "ReactNode", "Unset", "Item content."],
  ["onClick", "(event) => void", "Unset", "Handle selection."],
  ["disabled", "boolean", "false", "Prevent selection."],
  [
    "color",
    "MenuItemColor",
    "neutral",
    "Semantic item tone and matching soft hover, without a pointer border.",
  ],
  ["danger", "boolean", "false", "Legacy shorthand for color=danger; explicit color wins."],
  ["icon", "ReactNode", "Unset", "Decorative leading icon."],
  ["description", "ReactNode", "Unset", "Secondary text."],
  ["shortcut", "ReactNode", "Unset", "Visual shortcut hint; does not register a shortcut."],
  ["label", "string", "Unset", "Override text used for keyboard typeahead."],
  [
    "closeOnClick",
    "boolean",
    "true",
    "Whether to dismiss after selection (false for checkbox/radio by default).",
  ],
  [
    "aria-label / aria-describedby / id",
    "string",
    "Unset",
    "Accessible name, description or item ID.",
  ],
  ["className / style", "string / CSSProperties", "Unset", "Style overrides."],
];
const OTHER_PROPS: readonly PropRow[] = [
  [
    "Menu.CheckboxItem",
    "checked / defaultChecked / onCheckedChange",
    "false",
    "Toggle a setting; controlled or uncontrolled.",
  ],
  [
    "Menu.RadioGroup",
    "value / defaultValue / onValueChange / disabled",
    "Unset",
    "Single selection, string or number values.",
  ],
  ["Menu.RadioItem", "value: MenuValue", "Required", "Radio option inside the group."],
  [
    "Menu.LinkItem",
    "href / target / rel / download",
    "Unset",
    "Native navigation link; closes by default.",
  ],
  ["Menu.Group / Menu.Label", "children / className", "Unset", "Related items and group heading."],
  ["Menu.Separator", "className / style", "Unset", "Separates item groups."],
  [
    "Menu.Sub",
    "open / defaultOpen / onOpenChange / disabled / loopFocus / closeParentOnEsc",
    "Unset",
    "Nested menu with its own state.",
  ],
  [
    "Menu.SubTrigger",
    "openOnHover / delay / closeDelay / disabled / icon / label / description",
    "true / 100 / 0",
    "Submenu trigger; keyboard and pointer navigation.",
  ],
];

function SelectionExample() {
  const [checked, setChecked] = useState(true);
  const [value, setValue] = useState<MenuValue>("comfortable");
  return (
    <Stack gap={2}>
      <Flex gap={2} wrap="wrap">
        <Menu>
          <Menu.Trigger>
            <Button>View options</Button>
          </Menu.Trigger>
          <Menu.Content>
            <Menu.CheckboxItem checked={checked} onCheckedChange={setChecked}>
              Show grid
            </Menu.CheckboxItem>
            <Menu.Separator />
            <Menu.RadioGroup value={value} onValueChange={setValue} aria-label="Density">
              <Menu.RadioItem value="compact">Compact</Menu.RadioItem>
              <Menu.RadioItem value="comfortable">Comfortable</Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu>
        <Box as="span" aria-live="polite">
          Grid: {checked ? "On" : "Off"} • {value}
        </Box>
      </Flex>
    </Stack>
  );
}

function ActionsExample() {
  const [selected, setSelected] = useState("None");
  return (
    <Flex align="center" gap={2} wrap="wrap">
      <Menu>
        <Menu.Trigger>
          <IconButton
            aria-label="More actions"
            icon={<MoreHorizontal />}
            variant="outline"
            color="neutral"
          />
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item
            icon={<Edit />}
            description="Change the display name"
            onClick={() => setSelected("Rename")}
          >
            Rename
          </Menu.Item>
          <Menu.Item icon={<Copy />} shortcut="⌘D" onClick={() => setSelected("Duplicate")}>
            Duplicate
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item danger onClick={() => setSelected("Delete")}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu>
      <Box as="span" aria-live="polite">
        Selected: {selected}
      </Box>
    </Flex>
  );
}
function ControlledExample() {
  const [open, setOpen] = useState(false);
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <Menu.Trigger>
        <Button variant="outline">{open ? "Close controlled" : "Open controlled"}</Button>
      </Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Account</Menu.Item>
        <Menu.Item closeOnClick={false}>Keep menu open</Menu.Item>
      </Menu.Content>
    </Menu>
  );
}

export function MenuPage() {
  return (
    <ComponentDefaultsProvider components={BUTTON_DEFAULTS}>
      <Stack gap={8}>
        <section data-kx-menu-playground="">
          <h2>Playground</h2>
          <LayoutPlayground
            name="Menu"
            groups={GROUPS}
            defaults={{}}
            labels={["Menu"]}
            description="Open the menu and try keyboard navigation, groups and destructive actions. Reset restores the actual component defaults."
            renderPreview={(state) => {
              const { root, trigger, content, item } = split(state);
              return (
                <Box p={8} style={{ minHeight: 180, display: "grid", placeItems: "center" }}>
                  <Menu {...(root as MenuProps)}>
                    <Menu.Trigger {...(trigger as Omit<MenuTriggerProps, "children">)}>
                      <Button>Open menu</Button>
                    </Menu.Trigger>
                    <Menu.Content {...(content as MenuContentProps)}>
                      <BasicItems color={item.color as MenuItemColor | undefined} />
                    </Menu.Content>
                  </Menu>
                </Box>
              );
            }}
            formatCode={(_, __, state) => {
              const { root, trigger, content, item } = split(state);
              return [
                'import { Button, Menu } from "@kreattix/react-ui";',
                'import { User, Settings } from "@kreattix/icons";',
                "",
                "<Menu" + attr(root) + ">",
                "  <Menu.Trigger" + attr(trigger) + "><Button>Open menu</Button></Menu.Trigger>",
                "  <Menu.Content" + attr(content) + ">",
                basicCode(item),
                "  </Menu.Content>",
                "</Menu>",
              ].join("\n");
            }}
          />
        </section>
        <section data-kx-menu-examples="">
          <h2>Examples</h2>
          <Stack gap={4}>
            <DemoCard
              label="Panel backgrounds: Solid and Subtle"
              data-demo="panel-colors"
              description="Change the whole popup with variant and bg. Neutral Solid is the default surface. On colored Solid panels the foreground is selected for contrast; item tones remain visible in hover feedback."
            >
              <Stack gap={3}>
                {PANEL_VARIANTS.map((variant) => (
                  <Box key={variant} data-variant={variant}>
                    <Box as="span" display="block" mb={2}>
                      {variant}
                    </Box>
                    <Flex gap={2} wrap="wrap">
                      {COLORS.map((bg) => (
                        <Menu key={bg}>
                          <Menu.Trigger>
                            <Button variant="outline" color={bg} size="sm">
                              {variant} {bg}
                            </Button>
                          </Menu.Trigger>
                          <Menu.Content variant={variant} bg={bg}>
                            <Menu.Group>
                              <Menu.Label>Appearance</Menu.Label>
                              <Menu.Item>Profile</Menu.Item>
                              <Menu.Item color="success">Approve</Menu.Item>
                              <Menu.Item color="danger">Delete</Menu.Item>
                            </Menu.Group>
                          </Menu.Content>
                        </Menu>
                      ))}
                    </Flex>
                  </Box>
                ))}
              </Stack>
              <ExampleCode
                code={PANEL_VARIANTS.flatMap((variant) =>
                  COLORS.map(
                    (bg) =>
                      '<Menu>\n  <Menu.Trigger><Button variant="outline" color="' +
                      bg +
                      '" size="sm">' +
                      variant +
                      " " +
                      bg +
                      '</Button></Menu.Trigger>\n  <Menu.Content variant="' +
                      variant +
                      '" bg="' +
                      bg +
                      '">\n    <Menu.Group><Menu.Label>Appearance</Menu.Label>\n      <Menu.Item>Profile</Menu.Item>\n      <Menu.Item color="success">Approve</Menu.Item>\n      <Menu.Item color="danger">Delete</Menu.Item>\n    </Menu.Group>\n  </Menu.Content>\n</Menu>',
                  ),
                ).join("\n\n")}
              />
            </DemoCard>
            <DemoCard
              label="Semantic item colors"
              data-demo="colors"
              description="Default neutral, plus five semantic tones. Hover uses the selected tone's soft tint without a border; keyboard focus stays visible."
            >
              <Menu>
                <Menu.Trigger>
                  <Button variant="outline">Item colors</Button>
                </Menu.Trigger>
                <Menu.Content>
                  {COLORS.map((color) => (
                    <Menu.Item key={color} color={color}>
                      {color}
                    </Menu.Item>
                  ))}
                </Menu.Content>
              </Menu>
              <ExampleCode
                code={[
                  "<Menu>",
                  '  <Menu.Trigger><Button variant="outline">Item colors</Button></Menu.Trigger>',
                  "  <Menu.Content>",
                  ...COLORS.map(
                    (color) => '    <Menu.Item color="' + color + '">' + color + "</Menu.Item>",
                  ),
                  "  </Menu.Content>",
                  "</Menu>",
                ].join("\n")}
              />
            </DemoCard>
            <DemoCard label="Actions, icons and shortcuts" data-demo="actions">
              <ActionsExample />
              <ExampleCode
                code={`const [selected, setSelected] = useState("None");
<Menu>
  <Menu.Trigger><IconButton aria-label="More actions" icon={<MoreHorizontal />} variant="outline" color="neutral" /></Menu.Trigger>
  <Menu.Content>
    <Menu.Item icon={<Edit />} description="Change the display name" onClick={() => setSelected("Rename")}>Rename</Menu.Item>
    <Menu.Item icon={<Copy />} shortcut="⌘D" onClick={() => setSelected("Duplicate")}>Duplicate</Menu.Item>
    <Menu.Separator />
    <Menu.Item danger onClick={() => setSelected("Delete")}>Delete</Menu.Item>
  </Menu.Content>
</Menu>
<span aria-live="polite">Selected: {selected}</span>`}
              />
            </DemoCard>
            <DemoCard
              label="Checkbox and radio items"
              data-demo="selection"
              description="Checkboxes toggle independently; radio groups select one option. Both keep the menu open by default."
            >
              <SelectionExample />
              <ExampleCode
                code={`const [checked, setChecked] = useState(true);
const [value, setValue] = useState<MenuValue>("comfortable");
<Menu>
  <Menu.Trigger><Button>View options</Button></Menu.Trigger>
  <Menu.Content>
    <Menu.CheckboxItem checked={checked} onCheckedChange={setChecked}>Show grid</Menu.CheckboxItem>
    <Menu.Separator />
    <Menu.RadioGroup value={value} onValueChange={setValue} aria-label="Density">
      <Menu.RadioItem value="compact">Compact</Menu.RadioItem>
      <Menu.RadioItem value="comfortable">Comfortable</Menu.RadioItem>
    </Menu.RadioGroup>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard
              label="Submenus and RTL"
              data-demo="submenus"
              description="Nested menus open toward logical inline-end, flip at viewport edges, and support directional arrow keys."
            >
              <Flex gap={3} wrap="wrap">
                {(["ltr", "rtl"] as const).map((dir) => (
                  <Menu key={dir} dir={dir}>
                    <Menu.Trigger>
                      <Button variant="outline">{dir.toUpperCase()} menu</Button>
                    </Menu.Trigger>
                    <Menu.Content>
                      <Menu.Item>Copy link</Menu.Item>
                      <Menu.Sub>
                        <Menu.SubTrigger>Export as</Menu.SubTrigger>
                        <Menu.Content>
                          <Menu.Item>PDF</Menu.Item>
                          <Menu.Item>PNG</Menu.Item>
                        </Menu.Content>
                      </Menu.Sub>
                    </Menu.Content>
                  </Menu>
                ))}
              </Flex>
              <ExampleCode
                code={`<Menu dir="rtl">
  <Menu.Trigger><Button variant="outline">RTL menu</Button></Menu.Trigger>
  <Menu.Content>
    <Menu.Item>Copy link</Menu.Item>
    <Menu.Sub>
      <Menu.SubTrigger>Export as</Menu.SubTrigger>
      <Menu.Content><Menu.Item>PDF</Menu.Item><Menu.Item>PNG</Menu.Item></Menu.Content>
    </Menu.Sub>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard label="Three sizes" data-demo="sizes">
              <div style={{ ...appearanceGrid, alignItems: "start", justifyItems: "start" }}>
                {SIZES.map((size) => (
                  <Menu key={size}>
                    <Menu.Trigger>
                      <Button size={size} variant="outline">
                        {size}
                      </Button>
                    </Menu.Trigger>
                    <Menu.Content size={size}>
                      <Menu.Item>Profile</Menu.Item>
                      <Menu.Item>Settings</Menu.Item>
                      <Menu.Item danger>Remove</Menu.Item>
                    </Menu.Content>
                  </Menu>
                ))}
              </div>
              <ExampleCode
                code={SIZES.map(
                  (size) =>
                    '<Menu>\n  <Menu.Trigger><Button size="' +
                    size +
                    '" variant="outline">' +
                    size +
                    '</Button></Menu.Trigger>\n  <Menu.Content size="' +
                    size +
                    '"><Menu.Item>Profile</Menu.Item><Menu.Item>Settings</Menu.Item><Menu.Item danger>Remove</Menu.Item></Menu.Content>\n</Menu>',
                ).join("\n\n")}
              />
            </DemoCard>
            <DemoCard label="Scrollable menu and trigger width" data-demo="scroll">
              <Menu>
                <Menu.Trigger>
                  <Button variant="outline" style={{ width: 220 }}>
                    Choose project
                  </Button>
                </Menu.Trigger>
                <Menu.Content matchTriggerWidth maxHeight={160}>
                  {Array.from({ length: 12 }, (_, index) => (
                    <Menu.Item key={index}>Project {index + 1}</Menu.Item>
                  ))}
                </Menu.Content>
              </Menu>
              <ExampleCode
                code={`<Menu>
  <Menu.Trigger><Button variant="outline" style={{ width: 220 }}>Choose project</Button></Menu.Trigger>
  <Menu.Content matchTriggerWidth maxHeight={160}>
    {Array.from({ length: 12 }, (_, index) => (
      <Menu.Item key={index}>Project {index + 1}</Menu.Item>
    ))}
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard label="Controlled open state" data-demo="controlled">
              <ControlledExample />
              <ExampleCode
                code={`const [open, setOpen] = useState(false);
<Menu open={open} onOpenChange={setOpen}>
  <Menu.Trigger><Button variant="outline">{open ? "Close controlled" : "Open controlled"}</Button></Menu.Trigger>
  <Menu.Content><Menu.Item>Account</Menu.Item><Menu.Item closeOnClick={false}>Keep menu open</Menu.Item></Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard label="Native navigation links" data-demo="links">
              <Menu>
                <Menu.Trigger>
                  <Button variant="outline">Documentation</Button>
                </Menu.Trigger>
                <Menu.Content>
                  <Menu.LinkItem href="/tooltip">Tooltip</Menu.LinkItem>
                  <Menu.LinkItem href="/button">Button</Menu.LinkItem>
                </Menu.Content>
              </Menu>
              <ExampleCode
                code={`<Menu>
  <Menu.Trigger><Button variant="outline">Documentation</Button></Menu.Trigger>
  <Menu.Content>
    <Menu.LinkItem href="/tooltip">Tooltip</Menu.LinkItem>
    <Menu.LinkItem href="/button">Button</Menu.LinkItem>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
          </Stack>
        </section>
        <section data-kx-menu-edges="">
          <h2>Edge cases</h2>
          <Stack gap={4}>
            <DemoCard
              label="Disabled and hover triggers"
              data-demo="trigger-edges"
              description="A disabled menu does not open; hover is optional, with ordinary click and keyboard activation still available."
            >
              <Flex gap={3} wrap="wrap">
                <Menu disabled>
                  <Menu.Trigger>
                    <Button>Disabled menu</Button>
                  </Menu.Trigger>
                  <Menu.Content>
                    <Menu.Item>Unavailable</Menu.Item>
                  </Menu.Content>
                </Menu>
                <Menu>
                  <Menu.Trigger openOnHover delay={150} closeDelay={100}>
                    <Button variant="outline">Hover menu</Button>
                  </Menu.Trigger>
                  <Menu.Content>
                    <Menu.Item>Preview</Menu.Item>
                  </Menu.Content>
                </Menu>
              </Flex>
              <ExampleCode
                code={`<Menu disabled>
  <Menu.Trigger><Button>Disabled menu</Button></Menu.Trigger>
  <Menu.Content><Menu.Item>Unavailable</Menu.Item></Menu.Content>
</Menu>
<Menu>
  <Menu.Trigger openOnHover delay={150} closeDelay={100}>
    <Button variant="outline">Hover menu</Button>
  </Menu.Trigger>
  <Menu.Content><Menu.Item>Preview</Menu.Item></Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard
              label="Constrained content, long labels and placement"
              data-demo="long-content"
              description="Long labels wrap, the popup fits the available viewport, and the preferred side can flip near the edge."
            >
              <Flex justify="end">
                <Menu>
                  <Menu.Trigger>
                    <Button variant="outline">Long label menu</Button>
                  </Menu.Trigger>
                  <Menu.Content
                    side="right"
                    align="end"
                    sideOffset={8}
                    alignOffset={4}
                    minWidth={180}
                    maxWidth={220}
                    maxHeight={140}
                  >
                    <Menu.Item description="This description wraps within the available width.">
                      An unusually long action label that must wrap
                    </Menu.Item>
                    <Menu.Item>ExtraLongUnbrokenActionLabelThatMustNeverOverflowTheMenu</Menu.Item>
                    <Menu.Item disabled>Unavailable action</Menu.Item>
                  </Menu.Content>
                </Menu>
              </Flex>
              <ExampleCode
                code={`<Menu>
  <Menu.Trigger><Button variant="outline">Long label menu</Button></Menu.Trigger>
  <Menu.Content side="right" align="end" sideOffset={8} alignOffset={4}
    minWidth={180} maxWidth={220} maxHeight={140}>
    <Menu.Item description="This description wraps within the available width.">
      An unusually long action label that must wrap
    </Menu.Item>
    <Menu.Item>ExtraLongUnbrokenActionLabelThatMustNeverOverflowTheMenu</Menu.Item>
    <Menu.Item disabled>Unavailable action</Menu.Item>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard
              label="Non-modal menu, no keyboard wrap"
              data-demo="nonmodal"
              description="Useful when the rest of the page should remain interactive. Home/End and typeahead still work, but arrows stop at the list boundary."
            >
              <Menu modal={false} loopFocus={false}>
                <Menu.Trigger>
                  <Button variant="outline">Non-modal options</Button>
                </Menu.Trigger>
                <Menu.Content>
                  <Menu.Item>First</Menu.Item>
                  <Menu.Item disabled>Disabled option</Menu.Item>
                  <Menu.Item>Last</Menu.Item>
                </Menu.Content>
              </Menu>
              <ExampleCode
                code={`<Menu modal={false} loopFocus={false}>
  <Menu.Trigger><Button variant="outline">Non-modal options</Button></Menu.Trigger>
  <Menu.Content>
    <Menu.Item>First</Menu.Item>
    <Menu.Item disabled>Disabled option</Menu.Item>
    <Menu.Item>Last</Menu.Item>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
            <DemoCard
              label="Selection dismissal and nested Escape"
              data-demo="dismissal"
              description="Override the default stay-open selection behavior, or close the entire menu with Escape from a submenu."
            >
              <Menu>
                <Menu.Trigger>
                  <Button variant="outline">Dismissal options</Button>
                </Menu.Trigger>
                <Menu.Content>
                  <Menu.CheckboxItem closeOnClick defaultChecked={false}>
                    Toggle and close
                  </Menu.CheckboxItem>
                  <Menu.RadioGroup defaultValue="first" aria-label="Choose once">
                    <Menu.RadioItem value="first" closeOnClick>
                      First and close
                    </Menu.RadioItem>
                    <Menu.RadioItem value="second" closeOnClick>
                      Second and close
                    </Menu.RadioItem>
                  </Menu.RadioGroup>
                  <Menu.Sub closeParentOnEsc>
                    <Menu.SubTrigger>Advanced</Menu.SubTrigger>
                    <Menu.Content>
                      <Menu.Item>Reset preferences</Menu.Item>
                    </Menu.Content>
                  </Menu.Sub>
                </Menu.Content>
              </Menu>
              <ExampleCode
                code={`<Menu>
  <Menu.Trigger><Button variant="outline">Dismissal options</Button></Menu.Trigger>
  <Menu.Content>
    <Menu.CheckboxItem closeOnClick defaultChecked={false}>Toggle and close</Menu.CheckboxItem>
    <Menu.RadioGroup defaultValue="first" aria-label="Choose once">
      <Menu.RadioItem value="first" closeOnClick>First and close</Menu.RadioItem>
      <Menu.RadioItem value="second" closeOnClick>Second and close</Menu.RadioItem>
    </Menu.RadioGroup>
    <Menu.Sub closeParentOnEsc>
      <Menu.SubTrigger>Advanced</Menu.SubTrigger>
      <Menu.Content><Menu.Item>Reset preferences</Menu.Item></Menu.Content>
    </Menu.Sub>
  </Menu.Content>
</Menu>`}
              />
            </DemoCard>
          </Stack>
        </section>
        <PropsTable
          title="Menu Props"
          rows={ROOT_PROPS}
          description="Root controlled/uncontrolled behavior and direction."
        />
        <PropsTable
          title="Menu.Trigger Props"
          rows={TRIGGER_PROPS}
          description="Use a Button, IconButton or accessible native button."
        />
        <PropsTable
          title="Menu.Content Props"
          rows={CONTENT_PROPS}
          description="Appearance, viewport-safe sizing and placement."
        />
        <PropsTable
          title="Menu.Item Props"
          rows={ITEM_PROPS}
          description="Actions, presentation and accessible item behavior."
        />
        <PropsTable
          title="Menu related components"
          rows={OTHER_PROPS}
          description="Compound components for richer menus."
        />
        <DemoCard label="Accessibility">
          <Box as="p" color="muted">
            Use Menu for a compact list of actions or settings, not primary site navigation.
            Enter/Space open or activate; the arrows move between items, Home/End jump, typing finds
            an item, and Escape dismisses. Icons and shortcut hints are decorative; use an
            accessible label for an icon-only trigger. The shortcut prop displays a hint, not a
            keyboard binding.
          </Box>
        </DemoCard>
      </Stack>
    </ComponentDefaultsProvider>
  );
}
