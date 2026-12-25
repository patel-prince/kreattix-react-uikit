import { useState, type ComponentPropsWithRef } from "react";
import { Box, Stack } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

const elements = ["div", "section", "article", "aside", "span"] as const;
const descriptions = {
  div: "Default generic container",
  section: "A named section of content",
  article: "Self-contained content",
  aside: "Related, complementary content",
  span: "An inline text container",
};

function CustomLink(props: ComponentPropsWithRef<"a">) {
  return <a {...props} />;
}

function ComposedEvents() {
  const [events, setEvents] = useState<string[]>([]);
  const [cancel, setCancel] = useState(false);
  return (
    <Stack gap={2}>
      <label>
        <input
          type="checkbox"
          checked={cancel}
          onChange={(event) => setCancel(event.target.checked)}
        />{" "}
        Prevent default in child
      </label>
      <Box
        asChild
        onClick={() => setEvents((current) => [...current, "Box"])}
        border
        radius="xs"
        p={2}
        cursor="pointer"
        bg="surface"
        color="text"
      >
        <button
          type="button"
          onClick={(event) => {
            setEvents(["Child"]);
            if (cancel) event.preventDefault();
          }}
        >
          Run handlers
        </button>
      </Box>
      <Box
        as="output"
        aria-live="polite"
        data-testid="box-event-order"
        p={2}
        bg="surface-subtle"
        radius="xs"
      >
        {events.join(" → ") || "No action yet"}
      </Box>
    </Stack>
  );
}

export function BoxPolymorphicExamples() {
  return (
    <section data-kx-box-as="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Polymorphic elements</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Box is a div by default. Use as to render a different element or component, or asChild to
        apply Box styling to an existing element without an extra wrapper.
      </Box>
      <Stack gap={4}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Render with as</h3>
        <div style={appearanceGrid}>
          {elements.map((element) => (
            <DemoCard
              key={element}
              label={element === "div" ? "Default (div)" : `as="${element}"`}
              description={descriptions[element]}
            >
              <Box
                as={element}
                aria-label={element === "section" ? "Example section" : undefined}
                p={2}
                bg="primary-subtle"
                radius="xs"
                border
                data-box-element={element}
              >
                {element} content
              </Box>
            </DemoCard>
          ))}
          <DemoCard label='as="a"' description="Native link with its href">
            <Box
              as="a"
              href="#box"
              display="inline-block"
              p={2}
              bg="primary-subtle"
              color="primary-text"
              radius="xs"
              data-box-element="a"
            >
              Go to Box
            </Box>
          </DemoCard>
          <DemoCard label='as="button"' description="Native button with keyboard behavior">
            <Box
              as="button"
              type="button"
              cursor="pointer"
              border
              p={2}
              bg="surface"
              color="text"
              radius="xs"
              data-box-element="button"
            >
              Native button
            </Box>
          </DemoCard>
          <DemoCard
            label="as={CustomLink}"
            description="Custom component forwards native props and ref"
          >
            <Box
              as={CustomLink}
              href="#box"
              display="inline-block"
              p={2}
              bg="primary-subtle"
              color="primary-text"
              radius="xs"
              data-box-element="custom"
            >
              Custom link
            </Box>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            elements
              .map(
                (element) =>
                  `<Box${element === "div" ? "" : ` as="${element}"`} p={2}>${element} content</Box>`,
              )
              .join("\n") +
            '\n<Box as="a" href="#box">Go to Box</Box>\n<Box as="button" type="button">Native button</Box>\n\nfunction CustomLink(props: React.ComponentPropsWithRef<"a">) {\n  return <a {...props} />;\n}\n<Box as={CustomLink} href="#box">Custom link</Box>'
          }
        />
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Render with asChild</h3>
        <div style={appearanceGrid}>
          <DemoCard
            label="Single native child"
            description="Classes and styles are applied to the link itself"
          >
            <Box
              asChild
              p={2}
              bg="primary-subtle"
              radius="xs"
              color="primary-text"
              display="inline-block"
            >
              <a href="#box" data-testid="box-slotted-link">
                asChild link
              </a>
            </Box>
          </DemoCard>
          <DemoCard label="Multiple children" description="Falls back to the normal Box wrapper">
            <Box asChild p={2} border radius="xs" data-testid="box-slot-fallback">
              <span>First</span>
              {" · "}
              <span>Second</span>
            </Box>
          </DemoCard>
          <DemoCard
            label="Event composition"
            description="Child first; preventDefault skips the Box handler"
          >
            <ComposedEvents />
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Box asChild p={2} bg="primary-subtle" radius="xs">\n  <a href="#box">asChild link</a>\n</Box>\n\n<Box asChild p={2} border>\n  <span>First</span>\n  <span>Second</span>\n</Box>\n\n<Box asChild bg="surface" color="text" border p={2} onClick={() => console.log("Box")}>\n  <button type="button" onClick={(event) => {\n    console.log("Child");\n    // event.preventDefault(); // Skip Box handler\n  }}>Run handlers</button>\n</Box>'
          }
        />
        <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
          Child classes, styles and refs are merged. Child styles win when a property overlaps. A
          Fragment, multiple children or non-element content uses the normal Box wrapper. Custom
          children must forward props and refs to their rendered element.
        </Box>
      </Stack>
    </section>
  );
}

export function BoxAccessibilityExamples() {
  return (
    <section data-kx-box-a11y="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Accessibility and visually hidden
      </h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Use semantic elements and native HTML accessibility props. visuallyHidden hides
        non-interactive content visually while keeping it available to assistive technology.
      </Box>
      <Stack gap={3}>
        <div style={appearanceGrid}>
          <DemoCard
            label="visuallyHidden"
            description="The extra text remains hidden even with spacing and sizing props"
          >
            <Box p={2} bg="surface-subtle" radius="xs" position="relative">
              Visible text
              <Box as="span" visuallyHidden p={4} minW={100} h={100} data-testid="box-hidden-text">
                Extra text for screen readers
              </Box>
            </Box>
          </DemoCard>
          <DemoCard
            label="Accessible name"
            description="An icon-only button with a screen-reader label"
          >
            <Box
              as="button"
              type="button"
              border
              radius="xs"
              p={2}
              bg="surface"
              color="text"
              cursor="pointer"
            >
              <span aria-hidden="true">+</span>
              <Box as="span" visuallyHidden>
                Add item
              </Box>
            </Box>
          </DemoCard>
          <DemoCard
            label='display="none"'
            description="Unlike visuallyHidden, this removes content from the accessibility tree"
          >
            <Box p={2} bg="surface-subtle" radius="xs">
              Visible text
              <Box as="span" display="none" data-testid="box-display-none">
                Hidden from everyone
              </Box>
            </Box>
          </DemoCard>
          <DemoCard label="Native ARIA props" description="An accessible, named region">
            <Box
              as="section"
              aria-label="Account information"
              p={2}
              bg="surface-subtle"
              radius="xs"
            >
              Account information
            </Box>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Box as="span">Visible text</Box>\n<Box as="span" visuallyHidden p={4} minW={100} h={100}>Extra text for screen readers</Box>\n\n<Box as="button" type="button">\n  <span aria-hidden="true">+</span>\n  <Box as="span" visuallyHidden>Add item</Box>\n</Box>\n\n<Box as="span" display="none">Hidden from everyone</Box>\n\n<Box as="section" aria-label="Account information">Account information</Box>'
          }
        />
        <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
          Do not use visuallyHidden to conceal focusable controls. Use a native button or link for
          interaction, and supply an accessible name for icon-only controls.
        </Box>
      </Stack>
    </section>
  );
}
