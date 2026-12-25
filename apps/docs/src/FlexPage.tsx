import { FlexPlayground } from "./components/FlexPlayground";
import { FlexDirectionExamples } from "./components/FlexDirectionExamples";
import { FlexAlignmentExamples } from "./components/FlexAlignmentExamples";
import { FlexGapExamples } from "./components/FlexGapExamples";
import { FlexResponsiveExamples } from "./components/FlexResponsiveExamples";
import { FlexItemExamples } from "./components/FlexItemExamples";
import { FlexPropsTables } from "./components/FlexPropsTables";
import {
  FlexAlignContentExamples,
  FlexAdvancedResponsiveExamples,
  FlexAdvancedItemExamples,
} from "./components/FlexExtendedExamples";
import { Flex } from "@kreattix/react-ui";

export function FlexPage() {
  return (
    <Flex direction="column" gap={8}>
      <FlexPlayground />

      <FlexDirectionExamples />

      <FlexAlignmentExamples />
      <FlexAlignContentExamples />
      <FlexGapExamples />
      <FlexResponsiveExamples />
      <FlexAdvancedResponsiveExamples />
      <FlexItemExamples />
      <FlexAdvancedItemExamples />

      <FlexPropsTables />
    </Flex>
  );
}
