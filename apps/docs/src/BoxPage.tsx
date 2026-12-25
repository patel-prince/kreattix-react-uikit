import { Stack } from "@kreattix/react-ui";
import { BoxPropsTable } from "./components/BoxPropsTable";
import { BoxPlayground } from "./components/BoxPlayground";
import { BoxSpacingExamples } from "./components/BoxSpacingExamples";
import { BoxAppearanceExamples } from "./components/BoxAppearanceExamples";
import { BoxBorderExamples } from "./components/BoxBorderExamples";
import { BoxSizeExamples } from "./components/BoxSizeExamples";
import { BoxDisplayExamples } from "./components/BoxDisplayExamples";
import { BoxPositionExamples } from "./components/BoxPositionExamples";
import { BoxPolymorphicExamples, BoxAccessibilityExamples } from "./components/BoxSemanticExamples";

export function BoxPage() {
  return (
    <Stack gap={8}>
      <BoxPlayground />

      <BoxSpacingExamples />

      <BoxAppearanceExamples />

      <BoxBorderExamples />

      <BoxSizeExamples />

      <BoxDisplayExamples />

      <BoxPositionExamples />

      <BoxPolymorphicExamples />
      <BoxAccessibilityExamples />

      <BoxPropsTable />
    </Stack>
  );
}
