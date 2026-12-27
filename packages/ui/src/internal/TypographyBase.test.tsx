import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Heading } from "../components/Heading";
import { Text } from "../components/Text";
import { ThemeProvider } from "../components/ThemeProvider";
import { TypographyBase } from "./TypographyBase";

describe("shared typography rendering", () => {
  it("uses configured default weight unless explicitly overridden", () => {
    const defaults = { size: "md", weight: "bold", className: "" } as const;
    render(
      <>
        <TypographyBase as="p" typographyDefaults={defaults}>
          Configured default
        </TypographyBase>
        <TypographyBase as="p" typographyDefaults={defaults} weight="medium">
          Static override
        </TypographyBase>
        <TypographyBase as="p" typographyDefaults={defaults} weight={{ md: "medium" }}>
          Responsive override
        </TypographyBase>
        <TypographyBase as="p" typographyDefaults={{ size: "md", className: "" }}>
          Inherited weight
        </TypographyBase>
      </>,
    );
    expect(screen.getByText("Configured default").className).toContain("weight-bold");
    expect(screen.getByText("Static override").className).toContain("weight-medium");
    expect(screen.getByText("Static override").className).not.toContain("weight-bold");
    const responsive = screen.getByText("Responsive override");
    expect(responsive.className).toContain("weight-bold");
    expect(responsive.style.getPropertyValue("--kx-typography-weight-md")).toBe("500");
    expect(screen.getByText("Inherited weight").className).not.toContain("weight-");
  });

  it("keeps nested responsive styles local and preserves native heading semantics", () => {
    render(
      <Heading level={3} size={{ xs: "lg", md: "4xl" }} lineClamp={{ md: 3 }}>
        <Text as="span" size={{ md: "sm" }} lineClamp="none" underline>
          Nested text
        </Text>
        <Text as="span">Default text</Text>
      </Heading>,
    );
    const parent = screen.getByRole("heading", { level: 3 });
    const child = screen.getByText("Nested text");
    const sibling = screen.getByText("Default text");
    expect(child.parentElement).toBe(parent);
    expect(parent.style.getPropertyValue("--kx-typography-size-md")).toContain("2.25rem");
    expect(child.style.getPropertyValue("--kx-typography-size-md")).toContain("0.875rem");
    expect(sibling.style.getPropertyValue("--kx-typography-size-md")).toBe("");
    expect(sibling.className).toContain("size-md");
    expect(sibling.className).not.toContain("size-responsive-md");
    expect(child.className).toContain("clamp-none");
    expect(child.className).toContain("underline");
    expect(sibling.className).not.toContain("clamp-responsive-md");
  });

  it("preserves independent theme defaults, native refs, classes and inline style", () => {
    const headingRef = createRef<HTMLHeadingElement>();
    const textRef = createRef<HTMLParagraphElement>();
    render(
      <ThemeProvider
        components={{
          Text: { defaultProps: { size: "sm" } },
          Heading: { defaultProps: { level: 1, weight: "bold" } },
        }}
      >
        <Heading ref={headingRef} className="custom-heading" style={{ marginTop: 12 }}>
          Heading
        </Heading>
        <Text ref={textRef} className="custom-text" style={{ color: "currentColor" }}>
          Text
        </Text>
      </ThemeProvider>,
    );
    const heading = screen.getByRole("heading", { level: 1 });
    const text = screen.getByText("Text");
    expect(headingRef.current).toBe(heading);
    expect(textRef.current).toBe(text);
    expect(heading.className).toContain("weight-bold");
    expect(heading.className).toContain("custom-heading");
    expect(heading.style.marginTop).toBe("12px");
    expect(text.className).toContain("size-sm");
    expect(text.className).toContain("custom-text");
    expect(text.style.color.toLowerCase()).toBe("currentcolor");
  });
});
