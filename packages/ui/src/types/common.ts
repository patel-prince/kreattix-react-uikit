export type Size = "sm" | "md" | "lg";

export type SemanticColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";

export type FieldVariant = "outline" | "filled" | "ghost";

export type Radius = "none" | "sm" | "md" | "lg" | "full";

export type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

export interface PartStyleProps<Part extends string> {
  classNames?: Partial<Record<Part, string>>;
  styles?: Partial<Record<Part, import("react").CSSProperties>>;
}
