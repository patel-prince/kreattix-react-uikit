import type { ReactNode } from "react";
import { Box } from "@kreattix/react-ui";

export const appearanceGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
  gap: 12,
} as const;
export const appearanceLabel = { fontSize: 13, fontWeight: 600 } as const;

interface DemoCardProps {
  label: string;
  description?: string;
  children: ReactNode;
  [key: `data-${string}`]: string | undefined;
}

/** A consistent, reusable container for documentation examples. */
export function DemoCard({ label, description, children, ...attributes }: DemoCardProps) {
  return (
    <Box border radius="md" p={3} {...attributes}>
      <Box as="code" display="block" mb={description ? undefined : 2} style={appearanceLabel}>
        {label}
      </Box>
      {description && (
        <Box as="span" display="block" color="muted" mb={2} style={{ fontSize: 12 }}>
          {description}
        </Box>
      )}
      {children}
    </Box>
  );
}
