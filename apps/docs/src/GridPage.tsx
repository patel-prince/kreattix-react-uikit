import { Stack } from "@kreattix/react-ui";
import { GridPlayground } from "./components/GridPlayground";
import { GridTrackExamples } from "./components/GridTrackExamples";
import { GridFlowExamples, GridAlignmentExamples } from "./components/GridFlowExamples";
import { GridGapExamples, GridResponsiveExamples } from "./components/GridGapExamples";
import { GridItemExamples } from "./components/GridItemExamples";
import { GridAdvancedExamples, GridAdvancedItemExamples } from "./components/GridAdvancedExamples";
import { GridPropsTables } from "./components/GridPropsTables";

export function GridPage() {
  return (
    <Stack gap={8}>
      <GridPlayground />
      <GridTrackExamples />
      <GridFlowExamples />
      <GridAlignmentExamples />
      <GridAdvancedExamples />
      <GridGapExamples />
      <GridResponsiveExamples />
      <GridItemExamples />
      <GridAdvancedItemExamples />

      <GridPropsTables />
    </Stack>
  );
}
