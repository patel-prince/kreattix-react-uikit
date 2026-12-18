import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Radius, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Table.module.css";

export type TableVariant = "default" | "striped" | "bordered" | "borderless" | "elevated";
export type TableSize = Size;
export type TableRadius = Radius;
export type TableAlign = "left" | "center" | "right";
export type TableSortDirection = "asc" | "desc" | null;

export interface TableOwnProps {
  variant?: TableVariant;
  size?: TableSize;
  radius?: TableRadius;
  hoverable?: boolean;
  stickyHeader?: boolean;
  maxHeight?: number | string;
}

export type TableProps = TableOwnProps & Omit<ComponentProps<"table">, keyof TableOwnProps>;

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={clsx(styles.header, className)} {...props} />;
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={clsx(styles.body, className)} {...props} />;
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot className={clsx(styles.footer, className)} {...props} />;
}

export interface TableRowProps extends ComponentProps<"tr"> {
  selected?: boolean;
}

function TableRow({ selected, className, ...props }: TableRowProps) {
  return <tr className={clsx(styles.row, selected && styles.selected, className)} {...props} />;
}

export interface TableHeadProps extends ComponentProps<"th"> {
  align?: TableAlign;
  sortable?: boolean;
  sortDirection?: TableSortDirection;
  onSort?: () => void;
}

function TableHead({
  align,
  sortable,
  sortDirection,
  onSort,
  className,
  children,
  ...props
}: TableHeadProps) {
  return (
    <th
      aria-sort={
        sortDirection === "asc"
          ? "ascending"
          : sortDirection === "desc"
            ? "descending"
            : undefined
      }
      onClick={sortable ? onSort : props.onClick}
      className={clsx(
        styles.headCell,
        align && styles[`align-${align}`],
        sortable && styles.sortable,
        sortDirection && styles.sortActive,
        className,
      )}
      {...props}
    >
      {sortable ? (
        <span className={styles.sortInner}>
          <span>{children}</span>
          <span className={styles.sortIcon} aria-hidden="true">
            {sortDirection === "asc" ? "↑" : sortDirection === "desc" ? "↓" : "↕"}
          </span>
        </span>
      ) : (
        children
      )}
    </th>
  );
}

export interface TableCellProps extends ComponentProps<"td"> {
  align?: TableAlign;
}

function TableCell({ align, className, ...props }: TableCellProps) {
  return <td className={clsx(styles.cell, align && styles[`align-${align}`], className)} {...props} />;
}

function TableEmpty({ colSpan, children = "No data available", className }: { colSpan: number; children?: React.ReactNode; className?: string }) {
  return (
    <tr className={styles.row}>
      <td colSpan={colSpan} className={clsx(styles.cell, styles.emptyCell, className)}>
        {children}
      </td>
    </tr>
  );
}

function TableRoot(rawProps: TableProps) {
  const {
    variant,
    size,
    radius,
    hoverable,
    stickyHeader,
    maxHeight,
    className,
    children,
    ...props
  } = useComponentProps("Table", rawProps, {
    variant: "default",
    size: "md",
    radius: "md",
    hoverable: true,
    stickyHeader: false,
  });

  return (
    <div
      style={maxHeight !== undefined ? { maxHeight } : undefined}
      className={clsx(
        styles.wrapper,
        styles[`variant-${variant}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        hoverable && styles.hoverable,
        stickyHeader && styles.stickyHeader,
      )}
    >
      <table className={clsx(styles.table, className)} {...props}>
        {children}
      </table>
    </div>
  );
}

export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Empty: TableEmpty,
});
