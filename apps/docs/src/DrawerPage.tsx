import { Stack } from "@kreattix/react-ui";
import { OverlayDocs } from "./components/OverlayDocs";
import { DrawerNativeExamples } from "./components/DrawerNativeExamples";
export function DrawerPage() {
  return (
    <Stack gap={8}>
      <OverlayDocs name="Drawer" />
      <DrawerNativeExamples />
    </Stack>
  );
}
