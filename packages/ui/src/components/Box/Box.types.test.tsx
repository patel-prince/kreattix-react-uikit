import { expect, it } from "vitest";
import { createRef } from "react";
import { Box } from "./Box";

export function boxTypeChecks() {
  const link = <Box as="a" href="/home" ref={createRef<HTMLAnchorElement>()} />;
  const slotted = (
    <Box asChild ref={createRef<HTMLButtonElement>()}>
      <button />
    </Box>
  );
  const valid = <Box p={{ xs: 1, md: 4 }} m="auto" w={{ md: "full" }} radius="xs" zIndex="toast" />;
  // @ts-expect-error CSS padding cannot be auto.
  const invalid = <Box p="auto" />;
  // @ts-expect-error anchor element refs are not div refs.
  const wrongRef = <Box as="a" ref={createRef<HTMLDivElement>()} />;
  const maxNone = <Box maxW={{ xs: 100, md: "none" }} maxH="none" />;
  // @ts-expect-error CSS maximum dimensions use none, not auto.
  const maxAuto = <Box maxW="auto" />;
  return [link, slotted, valid, invalid, wrongRef, maxNone, maxAuto];
}

it("typechecks the public Box API", () => {
  expect(boxTypeChecks()).toHaveLength(7);
});
