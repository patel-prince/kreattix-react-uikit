import type { CSSProperties } from "react";
import { Highlight, themes } from "prism-react-renderer";

interface CodeBlockProps {
  code: string;
  className?: string;
  testId?: string;
  preStyle?: CSSProperties;
}

/** Shared syntax-highlighted TSX output for documentation and playgrounds. */
export function CodeBlock({ code, className, testId, preStyle }: CodeBlockProps) {
  return (
    <Highlight theme={themes.vsDark} code={code} language="tsx">
      {({ style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={className}
          data-testid={testId}
          style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto", ...preStyle }}
        >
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
  );
}
