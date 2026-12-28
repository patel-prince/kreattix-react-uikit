import type { ComponentProps } from "react";
import { CircleCheckFilled, CircleCheck, Tick } from "./index";
const good: ComponentProps<typeof CircleCheck> = { strokeWidth: 1.5, size: "1em", color: "red" };
void good;
// @ts-expect-error filled geometry has no strokeWidth
const filledBad: ComponentProps<typeof CircleCheckFilled> = { strokeWidth: 2 };
void filledBad;
// @ts-expect-error named export, no runtime variant prop
const variantBad: ComponentProps<typeof Tick> = { variant: "filled" };
void variantBad;
// @ts-expect-error named export, no runtime shape prop
const shapeBad: ComponentProps<typeof Tick> = { shape: "sharp" };
void shapeBad;
// @ts-expect-error shape geometry cannot be changed via viewBox
const geometryBad: ComponentProps<typeof Tick> = { viewBox: "0 0 48 48" };
void geometryBad;
