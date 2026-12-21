import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  Stack,
  Table,
  type TableBg,
  type TableElevation,
  type TableRadius,
  type TableSize,
  type TableSortDirection,
  type TableVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: TableVariant[] = ["default", "striped", "bordered"];
const ELEVATIONS: TableElevation[] = ["none", "sm", "md", "lg"];
const BGS: TableBg[] = ["bg", "surface", "surface-alt", "transparent"];
const SIZES: TableSize[] = ["sm", "md", "lg"];
const RADII: TableRadius[] = ["none", "sm", "md", "lg", "full"];

const ROWS = [
  { name: "Alice Smith", role: "Admin", status: "Active", email: "alice@acme.com" },
  { name: "Bob Jones", role: "Editor", status: "Active", email: "bob@acme.com" },
  { name: "Charlie Brown", role: "Viewer", status: "Pending", email: "charlie@acme.com" },
  { name: "Diana Prince", role: "Admin", status: "Active", email: "diana@acme.com" },
];

export function TablePage() {
  const [variant, setVariant] = useState<TableVariant | "">("");
  const [elevation, setElevation] = useState<TableElevation | "">("");
  const [bg, setBg] = useState<TableBg | "">("");
  const [size, setSize] = useState<TableSize | "">("");
  const [radius, setRadius] = useState<TableRadius | "">("");
  const [outerBorder, setOuterBorder] = useState(true);
  const [hoverable, setHoverable] = useState(true);
  const [stickyHeader, setStickyHeader] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fixedLayout, setFixedLayout] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const [sortDir, setSortDir] = useState<TableSortDirection>(null);
  const [selectedEmails, setSelectedEmails] = useState<string[]>(["alice@acme.com"]);

  const sortedRows = [...ROWS].sort((a, b) => {
    if (!sortDir) return 0;
    return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
  });

  const toggleSort = () => {
    setSortDir((prev) => (prev === "asc" ? "desc" : prev === "desc" ? null : "asc"));
  };

  const allSelected = selectedEmails.length === ROWS.length;
  const someSelected = selectedEmails.length > 0 && !allSelected;

  const toggleAll = (checked: boolean) => {
    setSelectedEmails(checked ? ROWS.map((r) => r.email) : []);
  };

  const toggleRow = (email: string, checked: boolean) => {
    setSelectedEmails((prev) => (checked ? [...prev, email] : prev.filter((e) => e !== email)));
  };

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (elevation) propsList.push(`elevation="${elevation}"`);
  if (bg) propsList.push(`bg="${bg}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (!outerBorder) propsList.push("outerBorder={false}");
  if (!hoverable) propsList.push("hoverable={false}");
  if (stickyHeader) propsList.push("stickyHeader");
  if (loading) propsList.push("loading");
  if (fixedLayout) propsList.push("fixedLayout");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Table } from "@kreattix/react-ui";\n\n<Table${propsStr}>\n  <Table.Header>\n    <Table.Row>\n      <Table.Head>Name</Table.Head>\n      <Table.Head>Role</Table.Head>\n      <Table.Head>Status</Table.Head>\n    </Table.Row>\n  </Table.Header>\n  <Table.Body>\n    <Table.Row>\n      <Table.Cell>Alice Smith</Table.Cell>\n      <Table.Cell>Admin</Table.Cell>\n      <Table.Cell>Active</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{ display: "grid", gridTemplateColumns: "1fr 280px" }}
        >
          <Box p={6} bg="surface">
            <Table
              variant={variant || undefined}
              elevation={elevation || undefined}
              bg={bg || undefined}
              size={size || undefined}
              radius={radius || undefined}
              outerBorder={outerBorder}
              hoverable={hoverable}
              stickyHeader={stickyHeader}
              loading={loading}
              fixedLayout={fixedLayout}
            >
              <Table.Header>
                <Table.Row>
                  <Table.Head>Name</Table.Head>
                  <Table.Head>Role</Table.Head>
                  <Table.Head>Status</Table.Head>
                  <Table.Head>Email</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {ROWS.map((r) => (
                  <Table.Row key={r.email}>
                    <Table.Cell style={{ fontWeight: 500 }}>{r.name}</Table.Cell>
                    <Table.Cell>{r.role}</Table.Cell>
                    <Table.Cell>
                      <Badge size="sm" color={r.status === "Active" ? "success" : "warning"}>
                        {r.status}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell>{r.email}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </Box>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as TableVariant | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (default)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Elevation</span>
              <select
                value={elevation}
                onChange={(e) => setElevation(e.target.value as TableElevation | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (none)</option>
                {ELEVATIONS.map((el) => (
                  <option key={el} value={el}>{el}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Background</span>
              <select
                value={bg}
                onChange={(e) => setBg(e.target.value as TableBg | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (bg)</option>
                {BGS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as TableSize | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as TableRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={outerBorder} onChange={(e) => setOuterBorder(e.target.checked)} />
              outerBorder
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={hoverable} onChange={(e) => setHoverable(e.target.checked)} />
              hoverable
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={stickyHeader} onChange={(e) => setStickyHeader(e.target.checked)} />
              stickyHeader
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
              loading
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={fixedLayout} onChange={(e) => setFixedLayout(e.target.checked)} />
              fixedLayout
            </label>
          </Stack>
        </Box>
        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button variant="ghost" color="neutral" size="sm" onClick={() => setShowCode(!showCode)}>
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button variant="outline" color="neutral" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
              Copy
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={code} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Striped & Footer</h2>
        <Table variant="striped">
          <Table.Header>
            <Table.Row>
              <Table.Head>Item</Table.Head>
              <Table.Head>Qty</Table.Head>
              <Table.Head>Price</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>Pro License</Table.Cell>
              <Table.Cell>2</Table.Cell>
              <Table.Cell>$198</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>Support Add-on</Table.Cell>
              <Table.Cell>1</Table.Cell>
              <Table.Cell>$49</Table.Cell>
            </Table.Row>
          </Table.Body>
          <Table.Footer>
            <Table.Row>
              <Table.Cell>Total</Table.Cell>
              <Table.Cell>3</Table.Cell>
              <Table.Cell>$247</Table.Cell>
            </Table.Row>
          </Table.Footer>
        </Table>
        <ExampleCode
          code={`<Table variant="striped">\n  <Table.Header>...</Table.Header>\n  <Table.Body>...</Table.Body>\n  <Table.Footer>...</Table.Footer>\n</Table>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sortable &amp; Selectable</h2>
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head style={{ width: 44 }}>
                <Checkbox
                  aria-label="Select all rows"
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={toggleAll}
                />
              </Table.Head>
              <Table.Head sortable sortDirection={sortDir} onSort={toggleSort}>
                Name
              </Table.Head>
              <Table.Head>Role</Table.Head>
              <Table.Head align="right">Status</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {sortedRows.map((r) => {
              const isSelected = selectedEmails.includes(r.email);
              return (
                <Table.Row key={r.email} selected={isSelected}>
                  <Table.Cell>
                    <Checkbox
                      aria-label={`Select ${r.name}`}
                      checked={isSelected}
                      onCheckedChange={(checked) => toggleRow(r.email, checked)}
                    />
                  </Table.Cell>
                  <Table.Cell style={{ fontWeight: 500 }}>{r.name}</Table.Cell>
                  <Table.Cell>{r.role}</Table.Cell>
                  <Table.Cell align="right">
                    <Badge size="sm" color={r.status === "Active" ? "success" : "warning"}>
                      {r.status}
                    </Badge>
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table>
        <ExampleCode
          code={`<Table>\n  <Table.Header>\n    <Table.Row>\n      <Table.Head sortable sortDirection={sortDir} onSort={toggleSort}>Name</Table.Head>\n      <Table.Head align="right">Status</Table.Head>\n    </Table.Row>\n  </Table.Header>\n  <Table.Body>\n    <Table.Row selected={isSelected}>\n      <Table.Cell>Alice Smith</Table.Cell>\n      <Table.Cell align="right">Active</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sticky Header &amp; Max Height</h2>
        <Table stickyHeader maxHeight={180}>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>Role</Table.Head>
              <Table.Head>Email</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {[...ROWS, ...ROWS].map((r, i) => (
              <Table.Row key={`${r.email}-${i}`}>
                <Table.Cell>{r.name}</Table.Cell>
                <Table.Cell>{r.role}</Table.Cell>
                <Table.Cell>{r.email}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
        <ExampleCode
          code={`<Table stickyHeader maxHeight={180}>\n  <Table.Header>...</Table.Header>\n  <Table.Body>...</Table.Body>\n</Table>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Empty State</h2>
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>Role</Table.Head>
              <Table.Head>Email</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Empty colSpan={3}>No users found matching your filters.</Table.Empty>
          </Table.Body>
        </Table>
        <ExampleCode
          code={`<Table>\n  <Table.Header>...</Table.Header>\n  <Table.Body>\n    <Table.Empty colSpan={3}>No users found matching your filters.</Table.Empty>\n  </Table.Body>\n</Table>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["variant", "'default' | 'striped' | 'bordered'", "'default'"],
                ["elevation", "'none' | 'sm' | 'md' | 'lg'", "'none'"],
                ["bg", "'bg' | 'surface' | 'surface-alt' | 'transparent'", "'bg'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["outerBorder", "boolean", "true"],
                ["hoverable", "boolean", "true"],
                ["stickyHeader", "boolean", "false"],
                ["maxHeight", "number | string", "—"],
                ["loading", "boolean", "false"],
                ["fixedLayout", "boolean", "false"],
                ["toolbar", "ReactNode", "—"],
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
      </section>
    </Stack>
  );
}
