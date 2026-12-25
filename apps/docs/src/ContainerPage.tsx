import { Stack } from "@kreattix/react-ui";
import { ContainerPlayground } from "./components/ContainerPlayground";
import { ContainerExamples } from "./components/ContainerExamples";
import { PropsTable, type PropRow } from "./components/PropsTable";
const PROPS: readonly PropRow[] = [
  [
    "size",
    "sm | md | lg | xl | 2xl | fluid | full",
    "Unset (same as sm)",
    "First viewport breakpoint at which the container receives a maximum width. Fluid and full always use 100% width.",
  ],
];
export function ContainerPage() {
  return (
    <Stack gap={8}>
      <ContainerPlayground />
      <ContainerExamples />
      <PropsTable
        title="Container Props"
        rows={PROPS}
        description="Container inherits all Box props, including responsive padding (px), margins (mx), width (w), maxWidth (maxW), as and asChild. By default it is centered, 100% wide, and has horizontal padding of 4 (16px). Explicit Box utilities override these defaults."
      />
    </Stack>
  );
}
