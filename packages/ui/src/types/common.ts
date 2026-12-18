export type Size = "sm" | "md" | "lg";

export type SemanticColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";

export type FieldVariant = "outline" | "filled" | "ghost";

export type Radius = "none" | "sm" | "md" | "lg" | "full";

export type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;
