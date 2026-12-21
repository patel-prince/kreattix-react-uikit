import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Table } from "./Table";

describe("Table", () => {
  it("renders table with header, body, and cells", () => {
    render(
      <Table variant="striped">
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head>Role</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Alice</Table.Cell>
            <Table.Cell>Admin</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("supports keyboard-accessible sortable headers and aria-sort", () => {
    const onSort = vi.fn();
    render(
      <Table>
        <Table.Header>
          <Table.Row>
            <Table.Head sortable sortDirection="asc" onSort={onSort}>
              Name
            </Table.Head>
            <Table.Head sortable sortDirection={null}>
              Role
            </Table.Head>
          </Table.Row>
        </Table.Header>
      </Table>,
    );
    const nameHeader = screen.getByRole("columnheader", { name: "Name" });
    expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
    expect(screen.getByRole("columnheader", { name: "Role" })).toHaveAttribute("aria-sort", "none");

    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(onSort).toHaveBeenCalledTimes(1);
  });

  it("supports loading state, selected row, and Table.Empty", () => {
    render(
      <Table loading>
        <Table.Body>
          <Table.Row selected>
            <Table.Cell>Row 1</Table.Cell>
          </Table.Row>
          <Table.Empty colSpan={1}>Nothing here</Table.Empty>
        </Table.Body>
      </Table>,
    );
    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status", { name: "Loading table data" })).toBeInTheDocument();
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByText("Row 1").closest("tr")?.className).toContain("selected");
  });

  it("renders caption, toolbar, and elevation classes", () => {
    const { container } = render(
      <Table elevation="md" outerBorder={false} toolbar={<span>Team Members</span>}>
        <Table.Caption>Directory summary</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head sticky="left" verticalAlign="top">
              Name
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell sticky="left" verticalAlign="bottom">
              Alice
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    expect(screen.getByText("Team Members")).toBeInTheDocument();
    expect(screen.getByText("Directory summary")).toBeInTheDocument();
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("elevation-md");
    expect(wrapper.className).toContain("noOuterBorder");
  });

  it("supports bg prop on Table, Header, Row, Head, and Cell", () => {
    const { container } = render(
      <Table bg="surface">
        <Table.Header bg="surface-alt">
          <Table.Row>
            <Table.Head bg="bg">Name</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row bg="transparent">
            <Table.Cell bg="surface-alt">Alice</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("hasBg");
    expect(wrapper.className).toContain("bg-surface");
    expect(container.querySelector("thead")?.className).toContain("hasBg");
    expect(container.querySelector("thead")?.className).toContain("bg-surface-alt");
    expect(screen.getByRole("columnheader", { name: "Name" }).className).toContain("bg-bg");
    expect(screen.getByText("Alice").closest("tr")?.className).toContain("bg-transparent");
    expect(screen.getByText("Alice").className).toContain("bg-surface-alt");
  });
});
