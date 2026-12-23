import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Flex,
  Stack,
  Text,
  type BoxRadius,
  type CardElevation,
  type CardPadding,
  type CardSize,
  type CardVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: CardVariant[] = ["outlined", "filled", "ghost"];
const ELEVATIONS: CardElevation[] = ["none", "sm", "md", "lg"];
const PADDINGS: CardPadding[] = ["none", "sm", "md", "lg"];
const SIZES: CardSize[] = ["small", "medium", "large"];
const RADII: BoxRadius[] = ["none", "sm", "md", "lg", "xl", "2xl"];

const COVER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%234f46e5'/%3E%3Cstop offset='1' stop-color='%230284c7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3C/svg%3E";

const fieldStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
};

export function CardPage() {
  const [variant, setVariant] = useState<CardVariant | "">("");
  const [elevation, setElevation] = useState<CardElevation | "">("");
  const [size, setSize] = useState<CardSize | "">("");
  const [padding, setPadding] = useState<CardPadding | "">("");
  const [radius, setRadius] = useState<BoxRadius | "">("");
  const [hoverable, setHoverable] = useState(false);
  const [divided, setDivided] = useState(true);
  const [fullWidth, setFullWidth] = useState(false);
  const [bordered, setBordered] = useState<boolean | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [controlledTab, setControlledTab] = useState("overview");

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (elevation) propsList.push(`elevation="${elevation}"`);
  if (size) propsList.push(`size="${size}"`);
  if (padding) propsList.push(`padding="${padding}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (hoverable) propsList.push("hoverable");
  if (!divided) propsList.push("divided={false}");
  if (fullWidth) propsList.push("fullWidth");
  if (bordered === true) propsList.push("bordered");
  if (bordered === false) propsList.push("bordered={false}");
  if (loading) propsList.push("loading");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Avatar, Button, Card, Text } from "@kreattix/react-ui";

<Card${propsStr}>
  <Card.Header
    title="Card Title"
    subtitle="A short subtitle"
    avatar={<Avatar name="Ada Lovelace" size="sm" />}
    extra={<Button size="sm" variant="ghost" color="neutral">Edit</Button>}
  />
  <Card.Body>
    <Text size="sm" color="muted">Card body content goes here.</Text>
  </Card.Body>
  <Card.Footer>
    <Button size="sm">Save</Button>
  </Card.Footer>
</Card>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          data-kx-card-playground=""
          style={{ display: "grid", gridTemplateColumns: "1fr 300px", minHeight: 460 }}
        >
          <Flex align="center" justify="center" p={6} bg="surface" style={{ overflow: "auto", minWidth: 0 }}>
            <Card
              data-demo="playground"
              variant={variant || undefined}
              elevation={elevation || undefined}
              size={size || undefined}
              padding={padding || undefined}
              radius={radius || undefined}
              hoverable={hoverable}
              divided={divided}
              fullWidth={fullWidth}
              bordered={bordered}
              loading={loading}
              w={fullWidth ? undefined : 300}
            >
              <Card.Header
                title="Card Title"
                subtitle="A short subtitle"
                avatar={<Avatar name="Ada Lovelace" size="sm" />}
                extra={
                  <Button size="sm" variant="ghost" color="neutral">
                    Edit
                  </Button>
                }
              />
              <Card.Body>
                <Text size="sm" color="muted">
                  Card body content goes here. Built on Box with Header, Body, and Footer
                  slots.
                </Text>
              </Card.Body>
              <Card.Footer>
                <Flex justify="end" gap={2}>
                  <Button size="sm" variant="ghost" color="neutral">
                    Cancel
                  </Button>
                  <Button size="sm">Save</Button>
                </Flex>
              </Card.Footer>
            </Card>
          </Flex>

          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13, overflowY: "auto" }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as CardVariant | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Elevation</span>
              <select
                value={elevation}
                onChange={(e) => setElevation(e.target.value as CardElevation | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {ELEVATIONS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as CardSize | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {SIZES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Padding</span>
              <select
                value={padding}
                onChange={(e) => setPadding(e.target.value as CardPadding | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {PADDINGS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as BoxRadius | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {RADII.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <Flex gap={3} wrap="wrap">
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={hoverable}
                  onChange={(e) => setHoverable(e.target.checked)}
                />
                hoverable
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={divided}
                  onChange={(e) => setDivided(e.target.checked)}
                />
                divided
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={fullWidth}
                  onChange={(e) => setFullWidth(e.target.checked)}
                />
                fullWidth
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={loading}
                  onChange={(e) => setLoading(e.target.checked)}
                />
                loading
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={bordered ?? (variant !== "filled" && variant !== "ghost")}
                  onChange={(e) => setBordered(e.target.checked)}
                />
                bordered
              </label>
            </Flex>
          </Stack>
        </Box>
        <ExampleCode code={code} />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants and hover</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>variant</code> for the surface style. Set <code>hoverable</code> to lift the
          card on hover and focus.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-variants=""
        >
          {VARIANTS.map((v) => (
            <Card key={v} data-demo={v} variant={v} w={200}>
              <Card.Body>
                <div style={{ fontWeight: 600 }}>{v}</div>
                <Text size="sm" mt={1}>
                  variant=&quot;{v}&quot;
                </Text>
              </Card.Body>
            </Card>
          ))}
          <Card data-demo="hoverable" hoverable w={200}>
            <Card.Body>
              <div style={{ fontWeight: 600 }}>hoverable</div>
              <Text size="sm" color="muted" mt={1}>
                Hover to lift
              </Text>
            </Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card variant="filled">\n  <Card.Body>Filled card</Card.Body>\n</Card>\n<Card hoverable>\n  <Card.Body>Hover me</Card.Body>\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Sizes and header shortcuts
        </h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>size</code> for a padding preset: <code>small</code>, <code>medium</code> or{" "}
          <code>large</code>. An explicit <code>padding</code> wins over <code>size</code>. For
          short cards, set <code>title</code>, <code>subtitle</code> and <code>extra</code> directly
          on <code>Card</code> instead of adding a <code>Card.Header</code>. The shortcut header
          is ignored when a <code>Card.Header</code> child is present.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-sizes=""
        >
          {SIZES.map((s) => (
            <Card key={s} data-demo={`size-${s}`} size={s} w={200}>
              <Card.Body>
                <div style={{ fontWeight: 600 }}>size=&quot;{s}&quot;</div>
                <Text size="sm" color="muted" mt={1}>
                  Padding preset
                </Text>
              </Card.Body>
            </Card>
          ))}
          <Card
            data-demo="shortcut"
            style={{ width: 320 }}
            title="Shortcut header"
            subtitle="Top-level props"
            extra={
              <Button size="sm" variant="ghost" color="neutral">
                Edit
              </Button>
            }
          >
            <Card.Body>
              <Text size="sm" color="muted">
                No Card.Header child is needed.
              </Text>
            </Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card\n  size="small"\n  title="Shortcut header"\n  subtitle="Top-level props"\n  extra={<Button size="sm">Edit</Button>}\n>\n  <Card.Body>Content</Card.Body>\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Header and Meta</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>Card.Header</code> takes <code>title</code>, <code>subtitle</code>,{" "}
          <code>avatar</code> and <code>extra</code>. <code>Card.Meta</code> shows an avatar with
          a title and a description.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-header-demo=""
        >
          <Card data-demo="header" style={{ width: 320 }}>
            <Card.Header
              title="Weekly report"
              subtitle="Updated today"
              avatar={<Avatar name="Ada Lovelace" size="sm" />}
              extra={
                <Button size="sm" variant="ghost" color="neutral">
                  Edit
                </Button>
              }
            />
            <Card.Body>
              <Text size="sm" color="muted">
                Header shows an avatar, title, subtitle and extra content.
              </Text>
            </Card.Body>
          </Card>
          <Card data-demo="meta" style={{ width: 320 }}>
            <Card.Body>
              <Card.Meta
                avatar={<Avatar name="Grace Hopper" />}
                title="Grace Hopper"
                description="Computer scientist and navy officer."
              />
            </Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card.Header\n  title="Weekly report"\n  subtitle="Updated today"\n  avatar={<Avatar name="Ada Lovelace" size="sm" />}\n  extra={<Button size="sm">Edit</Button>}\n/>\n<Card.Meta\n  avatar={<Avatar name="Grace Hopper" />}\n  title="Grace Hopper"\n  description="Computer scientist."\n/>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Cover and media</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>Card.Cover</code> (or <code>Card.Media</code>) for an image or media area.
          The <code>cover</code> prop also takes a URL string or any node.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-cover-demo=""
        >
          <Card data-demo="cover-slot" style={{ width: 320 }}>
            <Card.Cover src={COVER_IMAGE} alt="Blue gradient cover" />
            <Card.Body>
              <Text size="sm" color="muted">
                Card.Cover keeps a 16:9 frame and crops the image to fill it.
              </Text>
            </Card.Body>
          </Card>
          <Card data-demo="cover-prop" cover={COVER_IMAGE} style={{ width: 320 }}>
            <Card.Body>
              <Text size="sm" color="muted">
                The cover prop accepts a URL string or any node.
              </Text>
            </Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card>\n  <Card.Cover src="/images/cover.jpg" alt="Cover" />\n  <Card.Body>Content</Card.Body>\n</Card>\n<Card cover="/images/cover.jpg">\n  <Card.Body>Content</Card.Body>\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Actions</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>Card.Actions</code> renders a footer row. The <code>actions</code> prop adds an
          array of actions to the bottom of the card.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-actions-demo=""
        >
          <Card data-demo="actions-slot" style={{ width: 320 }}>
            <Card.Header title="Publish changes" />
            <Card.Body>
              <Text size="sm" color="muted">
                Use Card.Actions for a custom action row.
              </Text>
            </Card.Body>
            <Card.Actions>
              <Button size="sm" variant="ghost" color="neutral">
                Cancel
              </Button>
              <Button size="sm">Publish</Button>
            </Card.Actions>
          </Card>
          <Card
            data-demo="actions-prop"
            style={{ width: 320 }}
            actions={[
              <Button key="share" size="sm" variant="ghost" color="neutral">
                Share
              </Button>,
              <Button key="copy" size="sm" variant="ghost" color="neutral">
                Copy
              </Button>,
              <Button key="open" size="sm">
                Open
              </Button>,
            ]}
          >
            <Card.Header title="Shared report" />
            <Card.Body>
              <Text size="sm" color="muted">
                The actions prop renders buttons in a footer row.
              </Text>
            </Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card actions={[<Button key="share">Share</Button>, <Button key="open">Open</Button>]}>\n  <Card.Header title="Shared report" />\n  <Card.Body>Content</Card.Body>\n</Card>\n<Card.Actions>\n  <Button variant="ghost">Cancel</Button>\n  <Button>Save</Button>\n</Card.Actions>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Loading</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>loading</code> to show a skeleton in place of the content. Use{" "}
          <code>loadingRows</code> to change the number of lines. The card sets{" "}
          <code>aria-busy</code> while it loads.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-loading=""
        >
          <Card data-demo="loading" loading style={{ width: 320 }}>
            <Card.Body>Hidden while loading</Card.Body>
          </Card>
          <Card data-demo="loading-rows" loading loadingRows={5} style={{ width: 320 }}>
            <Card.Body>Hidden while loading</Card.Body>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card loading>\n  <Card.Body>Hidden while loading</Card.Body>\n</Card>\n<Card loading loadingRows={5}>\n  ...\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Grid</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>Card.Grid</code> divides the body into cells. Set <code>span</code> from 1 to 12
          to choose the cell width. The default is 4. Cells change their background on hover by
          default. Set <code>hoverable=&#123;false&#125;</code> to turn that off.
        </p>
        <Box p={3} border radius="md" data-kx-card-grid-demo="">
          <Card data-demo="grid" style={{ width: 420 }}>
            <Card.Header title="Grid layout" />
            <Card.Body>
              {["One", "Two", "Three", "Four"].map((label) => (
                <Card.Grid key={label} span={6} data-demo="grid-half">
                  <div style={{ fontWeight: 600 }}>{label}</div>
                </Card.Grid>
              ))}
              <Card.Grid span={12} data-demo="grid-full">
                <Text size="sm" color="muted">
                  Full width cell
                </Text>
              </Card.Grid>
            </Card.Body>
          </Card>
          <Card data-demo="grid-static" style={{ width: 420, marginTop: 16 }}>
            <Card.Header title="Grid without hover" />
            <Card.Body>
              <Card.Grid span={6} hoverable={false}>
                <div style={{ fontWeight: 600 }}>Still</div>
              </Card.Grid>
              <Card.Grid span={6} hoverable={false}>
                <div style={{ fontWeight: 600 }}>Calm</div>
              </Card.Grid>
            </Card.Body>
          </Card>
        </Box>
        <ExampleCode
          code={`<Card>\n  <Card.Body>\n    <Card.Grid span={6}>Half</Card.Grid>\n    <Card.Grid span={6}>Half</Card.Grid>\n    <Card.Grid span={12}>Full width</Card.Grid>\n  </Card.Body>\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Tabs</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>tabs</code> (or Ant Design&apos;s <code>tabList</code>) to show tabs in the
          card. Each item takes <code>key</code>, <code>tab</code> (or <code>label</code>),{" "}
          <code>content</code> and <code>disabled</code>. The tab list supports arrow keys, Home
          and End. Use <code>activeTabKey</code> and <code>onTabChange</code> for controlled tabs.
          Set <code>tabBarExtraContent</code> to a node for content after the tabs, or to{" "}
          <code>&#123; left, right &#125;</code> for content on both sides. Use{" "}
          <code>tabBarGutter</code> to change the space between tabs.
        </p>
        <Flex
          gap={4}
          wrap="wrap"
          p={3}
          border
          radius="md"
          align="start"
          data-kx-card-tabs-demo=""
        >
          <Card
            data-demo="tabs-content"
            style={{ width: 420 }}
            tabs={[
              {
                key: "overview",
                tab: "Overview",
                content: (
                  <Text size="sm" color="muted">
                    Overview content for the project.
                  </Text>
                ),
              },
              {
                key: "activity",
                tab: "Activity",
                content: (
                  <Text size="sm" color="muted">
                    Recent activity appears here.
                  </Text>
                ),
              },
              {
                key: "settings",
                tab: "Settings",
                disabled: true,
                content: (
                  <Text size="sm" color="muted">
                    Settings are locked.
                  </Text>
                ),
              },
            ]}
            tabBarExtraContent={
              <Button size="sm" variant="ghost" color="neutral">
                More
              </Button>
            }
          >
            <Card.Header
              title="Project settings"
              extra={
                <Button size="sm" variant="ghost" color="neutral">
                  Help
                </Button>
              }
            />
          </Card>
          <Card
            data-demo="tabs-controlled"
            style={{ width: 420 }}
            tabList={[
              { key: "overview", tab: "Overview" },
              { key: "activity", tab: "Activity" },
              { key: "settings", tab: "Settings" },
            ]}
            activeTabKey={controlledTab}
            onTabChange={setControlledTab}
          >
            <Card.Body>
              <Text size="sm" color="muted">
                {controlledTab === "overview"
                  ? "Controlled overview content."
                  : controlledTab === "activity"
                    ? "Controlled activity content."
                    : "Controlled settings content."}
              </Text>
            </Card.Body>
          </Card>
          <Card
            data-demo="tabs-extras"
            style={{ width: 420 }}
            tabBarGutter={4}
            tabBarExtraContent={{
              left: (
                <Button size="sm" variant="ghost" color="neutral">
                  Filter
                </Button>
              ),
              right: (
                <Button size="sm" variant="ghost" color="neutral">
                  Add
                </Button>
              ),
            }}
            tabs={[
              {
                key: "one",
                tab: "One",
                content: (
                  <Text size="sm" color="muted">
                    First extra demo panel.
                  </Text>
                ),
              },
              {
                key: "two",
                tab: "Two",
                content: (
                  <Text size="sm" color="muted">
                    Second extra demo panel.
                  </Text>
                ),
              },
            ]}
          />
        </Flex>
        <ExampleCode
          code={`<Card\n  tabs={[\n    { key: "overview", tab: "Overview", content: <Text>Overview content</Text> },\n    { key: "activity", tab: "Activity", content: <Text>Activity content</Text> },\n    { key: "settings", tab: "Settings", disabled: true },\n  ]}\n>\n  <Card.Header title="Project settings" />\n</Card>\n\n<Card\n  tabList={tabItems}\n  activeTabKey={key}\n  onTabChange={setKey}\n>\n  <Card.Body>{content}</Card.Body>\n</Card>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>RTL</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Header, meta, actions, and grid use logical sides, so they flip in RTL.
        </p>
        <Flex gap={4} wrap="wrap" p={3} border radius="md" data-kx-card-rtl="">
          <Card data-demo="rtl" dir="rtl" style={{ width: 320 }}>
            <Card.Header
              title="تقرير أسبوعي"
              subtitle="تم التحديث اليوم"
              extra={
                <Button size="sm" variant="ghost" color="neutral">
                  تعديل
                </Button>
              }
            />
            <Card.Body>
              <Text size="sm" color="muted">
                النص يبدأ من اليمين.
              </Text>
            </Card.Body>
            <Card.Footer>
              <Flex justify="start" gap={2}>
                <Button size="sm">حفظ</Button>
              </Flex>
            </Card.Footer>
          </Card>
        </Flex>
        <ExampleCode
          code={`<Card dir="rtl">\n  <Card.Header title="تقرير أسبوعي" extra={<Button size="sm">تعديل</Button>} />\n  <Card.Body>النص يبدأ من اليمين.</Card.Body>\n</Card>`}
        />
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
              </tr>
            </thead>
            <tbody>
              {[
                ["variant", "'outlined' | 'filled' | 'ghost'", "'outlined'"],
                ["elevation", "'none' | 'sm' | 'md' | 'lg'", "'none'"],
                ["size", "'small' | 'medium' | 'large'", "'medium'"],
                ["padding", "'none' | 'sm' | 'md' | 'lg'", "by size (16px)"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'", "'lg'"],
                ["hoverable", "boolean", "false"],
                ["divided", "boolean", "true"],
                ["fullWidth", "boolean", "false"],
                ["bordered", "boolean", "—"],
                ["cover", "ReactNode", "—"],
                ["title", "ReactNode (header shortcut)", "—"],
                ["subtitle", "ReactNode (header shortcut)", "—"],
                ["extra", "ReactNode (header shortcut)", "—"],
                ["actions", "ReactNode[]", "—"],
                ["loading", "boolean", "false"],
                ["loadingRows", "number", "3"],
                ["tabs", "CardTabItem[]", "—"],
                ["tabList", "CardTabItem[] (alias for tabs)", "—"],
                ["activeTabKey", "string", "—"],
                ["defaultActiveTabKey", "string", "—"],
                ["onTabChange", "(key: string) => void", "—"],
                ["tabBarExtraContent", "ReactNode | { left?: ReactNode; right?: ReactNode }", "—"],
                ["tabBarGutter", "number (px)", "—"],
                ["tabsLabel", "string", "'Card tabs'"],
                ["classNames", "Partial<Record<CardPart, string>>", "—"],
                ["styles", "Partial<Record<CardPart, CSSProperties>>", "—"],
              ].map(([prop, type, def]) => (
                <tr key={prop} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{prop}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{type}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <p style={{ marginTop: 10, fontSize: 13, color: "var(--kx-text-muted)" }}>
          The root has <code>data-kx-card</code>, <code>data-variant</code>, <code>data-size</code>{" "}
          and, while loading,{" "}
          <code>data-loading</code>. Parts use <code>data-kx-card-header</code>,{" "}
          <code>data-kx-card-body</code>, <code>data-kx-card-footer</code>,{" "}
          <code>data-kx-card-actions</code>, <code>data-kx-card-meta</code>,{" "}
          <code>data-kx-card-cover</code>, <code>data-kx-card-grid</code>,{" "}
          <code>data-kx-card-tabs</code>, <code>data-kx-card-tablist</code>,{" "}
          <code>data-kx-card-tab</code>, <code>data-kx-card-tabpanel</code> and{" "}
          <code>data-kx-card-skeleton</code>. The card accepts HTML props and a ref.{" "}
          <code>Card.Header</code> takes <code>title</code>, <code>subtitle</code>,{" "}
          <code>avatar</code> and <code>extra</code>. The top-level <code>title</code>,{" "}
          <code>subtitle</code> and <code>extra</code> props build a header when the card has no{" "}
          <code>Card.Header</code> child. <code>size</code> sets the padding preset and an explicit{" "}
          <code>padding</code> wins. <code>Card.Meta</code> takes{" "}
          <code>avatar</code>, <code>title</code> and <code>description</code>.{" "}
          <code>Card.Cover</code> (alias <code>Card.Media</code>) takes <code>src</code>,{" "}
          <code>alt</code>, <code>srcSet</code>, <code>sizes</code> and{" "}
          <code>objectPosition</code>. <code>Card.Grid</code> takes <code>span</code> (1 to 12) and{" "}
          <code>hoverable</code> (default <code>true</code>). <code>Card.Content</code> is an alias for <code>Card.Body</code>. The{" "}
          <code>classNames</code> and <code>styles</code> parts are <code>root</code>,{" "}
          <code>header</code>, <code>body</code>, <code>footer</code>, <code>cover</code>,{" "}
          <code>actions</code>, <code>meta</code>, <code>grid</code>, <code>title</code>,{" "}
          <code>subtitle</code>, <code>description</code>, <code>extra</code>,{" "}
          <code>avatar</code>, <code>skeleton</code>, <code>tabs</code>, <code>tabList</code>,{" "}
          <code>tab</code>, <code>tabExtra</code> and <code>tabPanel</code>. Tabs render as{" "}
          <code>role="tablist"</code> with <code>role="tab"</code> buttons and a{" "}
          <code>role="tabpanel"</code> panel. Tab extras use <code>data-kx-card-tab-extra</code>.{" "}
          <code>ThemeProvider</code> can set{" "}
          <code>components.Card.defaultProps</code>.
        </p>
      </section>
    </Stack>
  );
}
