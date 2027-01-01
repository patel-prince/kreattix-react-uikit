import { useState } from "react";
import { Button, Drawer, Flex, Input, Stack, Text } from "@kreattix/react-ui";
import { DemoCard } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
import { PropsTable, type PropRow } from "./PropsTable";

const nativeProps: PropRow[] = [
  ["swipeToClose", "boolean", "true", "Enable directional swipe dismissal."],
  [
    "swipeDirection",
    "'left' | 'right' | 'up' | 'down'",
    "Placement direction",
    "Override the native dismissal gesture direction.",
  ],
  [
    "swipeArea",
    "ReactElement",
    "Unset",
    "Render Drawer.SwipeArea outside the popup; style its hit area and provide a keyboard-accessible trigger.",
  ],
  [
    "snapPoints",
    "Array<number | string>",
    "Unset",
    "Bottom sheet heights as viewport fractions, pixels, px or rem strings.",
  ],
  [
    "snapPoint / defaultSnapPoint",
    "number | string | null",
    "First snap point",
    "Controlled or initial active sheet height.",
  ],
  [
    "onSnapPointChange",
    "(point, details) => void",
    "Unset",
    "Native change callback; can cancel the change.",
  ],
  [
    "snapToSequentialPoints",
    "boolean",
    "false",
    "Disable velocity-based skipping between snap points.",
  ],
  [
    "virtualKeyboardAware",
    "boolean",
    "false",
    "Enable native software-keyboard support for bottom sheets.",
  ],
  [
    "handle",
    "Drawer.Handle",
    "Unset",
    "Connect detached Drawer.Trigger elements; create with Drawer.createHandle().",
  ],
];

function SnapPointsDemo() {
  const [point, setPoint] = useState<number | string | null>(0.5);
  return (
    <Drawer
      placement="bottom"
      snapPoints={[0.25, 0.5, 0.9]}
      snapPoint={point}
      onSnapPointChange={setPoint}
      snapToSequentialPoints
      title="Snap points"
      trigger={<Button>Open snap sheet</Button>}
    >
      <Stack gap={3}>
        <Text>Active height: {point === null ? "Closed" : String(point)}</Text>
        <Flex gap={2} wrap="wrap">
          <Button onClick={() => setPoint(0.25)}>25%</Button>
          <Button onClick={() => setPoint(0.5)}>50%</Button>
          <Button onClick={() => setPoint(0.9)}>90%</Button>
        </Flex>
        <Text>Swipe the header toward either adjacent snap point.</Text>
      </Stack>
    </Drawer>
  );
}

function DetachedTriggerDemo() {
  const [handle] = useState(() => Drawer.createHandle());
  return (
    <>
      <Flex gap={2}>
        <Drawer.Trigger handle={handle} render={<Button>Open from A</Button>} />
        <Drawer.Trigger handle={handle} render={<Button variant="outline">Open from B</Button>} />
      </Flex>
      <Drawer handle={handle} title="Detached drawer">
        <Text>Both triggers open the same native drawer. Focus returns to the active trigger.</Text>
      </Drawer>
    </>
  );
}

function IndentDemo() {
  return (
    <Drawer.Provider>
      <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
        <Drawer.IndentBackground
          style={{ position: "absolute", inset: 0, background: "var(--kx-border)" }}
        />
        <Drawer.Indent
          style={({ active }) => ({
            position: "relative",
            padding: 16,
            background: "var(--kx-bg)",
            transform: active ? "scale(.94)" : "scale(1)",
            transition: "transform 180ms ease",
          })}
        >
          <Stack gap={2}>
            <Text>Content indents while a drawer in the provider is open.</Text>
            <Drawer
              modal={false}
              closeOnBackdropClick={false}
              title="Indent drawer"
              trigger={<Button>Open indent demo</Button>}
            >
              <Text>
                Native Provider and Indent state drive the effect. Close to restore the content.
              </Text>
            </Drawer>
          </Stack>
        </Drawer.Indent>
      </div>
    </Drawer.Provider>
  );
}

function NonModalDemo() {
  const [count, setCount] = useState(0);
  return (
    <Flex gap={2} wrap="wrap">
      <Drawer
        modal={false}
        closeOnBackdropClick={false}
        title="Non-modal drawer"
        trigger={<Button>Open non-modal</Button>}
      >
        <Text>Background controls remain interactive.</Text>
      </Drawer>
      <Button variant="outline" onClick={() => setCount((value) => value + 1)}>
        Background clicks: {count}
      </Button>
    </Flex>
  );
}

export function DrawerNativeExamples() {
  return (
    <Stack gap={4}>
      <DemoCard
        label="Native swipe to dismiss"
        description="Swipe the header toward the drawer's physical edge. The native primitive handles the gesture."
      >
        <Flex gap={2} wrap="wrap">
          <Drawer title="Swipe enabled" trigger={<Button>Open swipeable drawer</Button>}>
            <Text>Swipe right to dismiss.</Text>
          </Drawer>
          <Drawer
            swipeToClose={false}
            title="Swipe disabled"
            trigger={<Button variant="outline">Open protected swipe drawer</Button>}
          >
            <Text>Dismiss with the close control.</Text>
          </Drawer>
        </Flex>
        <ExampleCode
          code={
            '<Drawer title="Swipe enabled" trigger={<Button>Open</Button>}>Content</Drawer>\n<Drawer swipeToClose={false} title="Swipe disabled" trigger={<Button>Open</Button>}>Content</Drawer>'
          }
        />
      </DemoCard>
      <DemoCard
        label="Snap points"
        description="Native controlled bottom-sheet heights, with sequential snapping and programmatic controls."
        data-kx-drawer-snap-demo=""
      >
        <SnapPointsDemo />
        <ExampleCode
          code={`const [point, setPoint] = useState<number | string | null>(0.5);
<Drawer placement="bottom" snapPoints={[0.25, 0.5, 0.9]} snapPoint={point}
  onSnapPointChange={setPoint} snapToSequentialPoints
  title="Snap points" trigger={<Button>Open snap sheet</Button>}>
  <Button onClick={() => setPoint(0.25)}>25%</Button>
  <Button onClick={() => setPoint(0.5)}>50%</Button>
  <Button onClick={() => setPoint(0.9)}>90%</Button>
</Drawer>`}
        />
      </DemoCard>
      <DemoCard
        label="Virtual keyboard aware bottom sheet"
        description="Native keyboard insets keep form input and content usable on touch devices."
      >
        <Drawer
          placement="bottom"
          virtualKeyboardAware
          size="lg"
          title="Keyboard-aware sheet"
          trigger={<Button>Open keyboard-aware sheet</Button>}
        >
          <Stack gap={3}>
            <Text>Focus the field on a mobile device.</Text>
            <Input aria-label="Device name" placeholder="Device name" />
          </Stack>
        </Drawer>
        <ExampleCode
          code={
            '<Drawer placement="bottom" virtualKeyboardAware size="lg" title="Keyboard-aware sheet" trigger={<Button>Open sheet</Button>}>\n  <Input aria-label="Device name" placeholder="Device name" />\n</Drawer>'
          }
        />
      </DemoCard>
      <DemoCard
        label="Swipe to open"
        description="Swipe left from the marked area to open the right drawer; a normal button remains available."
      >
        <Drawer
          title="Swipe-open drawer"
          trigger={<Button>Open normally</Button>}
          swipeArea={
            <Drawer.SwipeArea
              style={{
                marginTop: 12,
                padding: 16,
                border: "1px dashed var(--kx-border)",
                borderRadius: 8,
                touchAction: "none",
                textAlign: "center",
              }}
            >
              Swipe left here
            </Drawer.SwipeArea>
          }
        >
          <Text>Opened through the Base UI swipe area or normal trigger.</Text>
        </Drawer>
        <ExampleCode
          code={
            '<Drawer title="Swipe-open drawer" trigger={<Button>Open normally</Button>}\n  swipeArea={<Drawer.SwipeArea style={{ touchAction: "none", padding: 16 }}>Swipe left here</Drawer.SwipeArea>}>\n  Content\n</Drawer>'
          }
        />
      </DemoCard>
      <DemoCard
        label="Detached and multiple triggers"
        description="Native handles associate one drawer with multiple triggers."
        data-kx-drawer-detached-demo=""
      >
        <DetachedTriggerDemo />
        <ExampleCode
          code={`const [handle] = useState(() => Drawer.createHandle());
<Drawer.Trigger handle={handle} render={<Button>Open from A</Button>} />
<Drawer.Trigger handle={handle} render={<Button>Open from B</Button>} />
<Drawer handle={handle} title="Detached drawer">Content</Drawer>`}
        />
      </DemoCard>
      <DemoCard
        label="Indent effect"
        description="Native provider state supports app-level visual indents without custom state."
      >
        <IndentDemo />
        <ExampleCode
          code={`<Drawer.Provider>
  <div style={{ position: "relative", overflow: "hidden" }}>
    <Drawer.IndentBackground style={{ position: "absolute", inset: 0 }} />
    <Drawer.Indent style={({ active }) => ({
      transform: active ? "scale(.94)" : "scale(1)"
    })}>
      <Drawer modal={false} closeOnBackdropClick={false}
        title="Indent drawer" trigger={<Button>Open</Button>}>Content</Drawer>
    </Drawer.Indent>
  </div>
</Drawer.Provider>`}
        />
      </DemoCard>
      <DemoCard
        label="Non-modal interaction"
        description="Keep background interactions available while the drawer stays open."
      >
        <NonModalDemo />
        <ExampleCode
          code={
            '<Drawer modal={false} closeOnBackdropClick={false} title="Non-modal drawer" trigger={<Button>Open</Button>}>Content</Drawer>'
          }
        />
      </DemoCard>
      <DemoCard
        label="Advanced native composition"
        description="Drawer.Primitives provides the complete Base UI anatomy for custom layouts. Supply styles intentionally when using raw primitives."
      >
        <ExampleCode
          code={`const NativeDrawer = Drawer.Primitives;
<NativeDrawer.Root swipeDirection="right">
  <NativeDrawer.Trigger>Open custom</NativeDrawer.Trigger>
  <NativeDrawer.Portal>
    <NativeDrawer.Backdrop className="custom-backdrop" />
    <NativeDrawer.Viewport className="custom-viewport">
      <NativeDrawer.Popup className="custom-popup">
        <NativeDrawer.Content>
          <NativeDrawer.Title>Custom drawer</NativeDrawer.Title>
          <NativeDrawer.Description>Custom layout</NativeDrawer.Description>
          <NativeDrawer.Close>Close</NativeDrawer.Close>
        </NativeDrawer.Content>
      </NativeDrawer.Popup>
    </NativeDrawer.Viewport>
  </NativeDrawer.Portal>
</NativeDrawer.Root>`}
        />
      </DemoCard>
      <PropsTable
        title="Native Drawer features"
        rows={nativeProps}
        description="Native Base UI behavior exposed through the Kreattix Drawer API."
      />
    </Stack>
  );
}
