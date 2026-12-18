import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Box, Button, Flex } from "@kreattix/react-ui";

export function ExampleCode({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box mt={3} radius="md" border overflow="hidden">
      <Flex justify="between" align="center" p={3} bg="surface">
        <Button variant="ghost" color="neutral" size="sm" onClick={() => setOpen(!open)}>
          {open ? "Hide Code" : "Show Code"}
        </Button>
        <Button
          variant="outline"
          color="neutral"
          size="sm"
          onClick={() => navigator.clipboard.writeText(code)}
        >
          Copy
        </Button>
      </Flex>
      {open && (
        <Highlight theme={themes.vsDark} code={code} language="tsx">
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      )}
    </Box>
  );
}
