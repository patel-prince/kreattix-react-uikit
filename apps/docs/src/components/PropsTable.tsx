import type { ReactNode } from "react";
import { Box } from "@kreattix/react-ui";

export type PropRow<Name extends string = string> = readonly [
  name: Name,
  type: string,
  defaultValue: string,
  description: string,
];

const headerStyle = { padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" };
const cellStyle = { padding: "8px 12px", borderBottom: "1px solid var(--kx-border)" };
const codeCellStyle = { ...cellStyle, fontFamily: "var(--kx-font-mono)" };

export function PropsTable({
  title,
  rows,
  description,
}: {
  title: string;
  rows: readonly PropRow[];
  description: ReactNode;
}) {
  return (
    <section>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        {description}
      </Box>
      <Box
        overflowX="auto"
        border
        radius="md"
        role="region"
        aria-label={title + " reference"}
        tabIndex={0}
      >
        <table
          aria-label={title}
          style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
        >
          <thead>
            <tr style={{ backgroundColor: "var(--kx-surface)", textAlign: "left" }}>
              {["Prop", "Type", "Default", "Description"].map((header) => (
                <th key={header} scope="col" style={headerStyle}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([prop, type, defaultValue, description]) => (
              <tr key={prop}>
                <td style={codeCellStyle}>{prop}</td>
                <td style={{ ...codeCellStyle, color: "var(--kx-text-muted)" }}>{type}</td>
                <td style={codeCellStyle}>{defaultValue}</td>
                <td style={cellStyle}>{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </section>
  );
}
