import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";
import type { Radius, Size } from "../../types/common";
import { Spinner } from "../Spinner";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Table.module.css";

export type TableVariant = "default" | "striped" | "bordered";
export type TableElevation = "none" | "sm" | "md" | "lg";
export type TableBg = "bg" | "surface" | "surface-alt" | "transparent";
export type TableSize = Size;
export type TableRadius = Radius;
export type TableAlign = "left" | "center" | "right";
export type TableVerticalAlign = "top" | "middle" | "bottom";
export type TableStickySide = "left" | "right";
export type TableSortDirection = "asc" | "desc" | null;

export interface TableOwnProps {
  variant?: TableVariant;
  elevation?: TableElevation;
  bg?: TableBg;
  size?: TableSize;
  radius?: TableRadius;
  outerBorder?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  maxHeight?: number | string;
  loading?: boolean;
  fixedLayout?: boolean;
  toolbar?: ReactNode;
}

export type TableProps = TableOwnProps & Omit<ComponentProps<"table">, keyof TableOwnProps>;

export interface TableHeaderProps extends ComponentProps<"thead"> {
  bg?: TableBg;
}

function TableHeader({ bg, className, ...props }: TableHeaderProps) {
  return (
    <thead
      className={clsx(styles.header, bg && styles.hasBg, bg && styles[`bg-${bg}`], className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={clsx(styles.body, className)} {...props} />;
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot className={clsx(styles.footer, className)} {...props} />;
}

export interface TableRowProps extends ComponentProps<"tr"> {
  selected?: boolean;
  bg?: TableBg;
}

function TableRow({ selected, bg, className, ...props }: TableRowProps) {
  return (
    <tr
      className={clsx(styles.row, selected && styles.selected, bg && styles[`bg-${bg}`], className)}
      {...props}
    />
  );
}

export interface TableCaptionProps extends ComponentProps<"caption"> {
  side?: "top" | "bottom";
}

function TableCaption({ side = "top", className, ...props }: TableCaptionProps) {
  return (
    <caption
      className={clsx(styles.caption, side === "bottom" && styles.captionBottom, className)}
      {...props}
    />
  );
}

export interface TableHeadProps extends ComponentProps<"th"> {
  align?: TableAlign;
  verticalAlign?: TableVerticalAlign;
  sticky?: TableStickySide;
  bg?: TableBg;
  sortable?: boolean;
  sortDirection?: TableSortDirection;
  onSort?: () => void;
}

function TableHead({
  align,
  verticalAlign,
  sticky,
  bg,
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
        sortable
          ? sortDirection === "asc"
            ? "ascending"
            : sortDirection === "desc"
              ? "descending"
              : "none"
          : undefined
      }
      className={clsx(
        styles.headCell,
        align && styles[`align-${align}`],
        verticalAlign && styles[`vAlign-${verticalAlign}`],
        sticky && styles[`sticky-${sticky}`],
        bg && styles[`bg-${bg}`],
        sortable && styles.sortable,
        sortDirection && styles.sortActive,
        className,
      )}
      {...props}
    >
      {sortable ? (
        <button
          type="button"
          className={clsx(styles.sortButton, align && styles[`sortAlign-${align}`])}
          onClick={() => onSort?.()}
        >
          <span>{children}</span>
          <span className={styles.sortIcon} aria-hidden="true">
            {sortDirection === "asc" ? "↑" : sortDirection === "desc" ? "↓" : "↕"}
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export interface TableCellProps extends ComponentProps<"td"> {
  align?: TableAlign;
  verticalAlign?: TableVerticalAlign;
  sticky?: TableStickySide;
  bg?: TableBg;
  noWrap?: boolean;
  truncate?: boolean;
}

function TableCell({
  align,
  verticalAlign,
  sticky,
  bg,
  noWrap,
  truncate,
  className,
  ...props
}: TableCellProps) {
  return (
    <td
      className={clsx(
        styles.cell,
        align && styles[`align-${align}`],
        verticalAlign && styles[`vAlign-${verticalAlign}`],
        sticky && styles[`sticky-${sticky}`],
        bg && styles[`bg-${bg}`],
        noWrap && styles.noWrap,
        truncate && styles.truncate,
        className,
      )}
      {...props}
    />
  );
}

export interface TableEmptyProps {
  colSpan: number;
  children?: ReactNode;
  className?: string;
}

function TableEmpty({ colSpan, children = "No data available", className }: TableEmptyProps) {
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
    elevation,
    bg,
    size,
    radius,
    outerBorder,
    hoverable,
    stickyHeader,
    maxHeight,
    loading,
    fixedLayout,
    toolbar,
    className,
    children,
    ...props
  } = useComponentProps("Table", rawProps, {
    variant: "default",
    elevation: "none",
    size: "md",
    radius: "md",
    outerBorder: true,
    hoverable: true,
    stickyHeader: false,
    loading: false,
    fixedLayout: false,
  });

  const tableEl = (
    <div
      style={maxHeight !== undefined ? { maxHeight } : undefined}
      className={styles.scrollArea}
    >
      <table
        className={clsx(styles.table, fixedLayout && styles.fixedLayout, className)}
        {...props}
        aria-busy={loading || props["aria-busy"] || undefined}
      >
        {children}
      </table>
      {loading ? (
        <div className={styles.loadingOverlay}>
          <Spinner size="sm" label="Loading table data" />
        </div>
      ) : null}
    </div>
  );

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[`variant-${variant}`],
        elevation && elevation !== "none" && styles[`elevation-${elevation}`],
        bg && styles.hasBg,
        bg && styles[`bg-${bg}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        !outerBorder && styles.noOuterBorder,
        hoverable && styles.hoverable,
        stickyHeader && styles.stickyHeader,
        loading && styles.isLoading,
      )}
    >
      {toolbar ? <div className={styles.toolbar}>{toolbar}</div> : null}
      {tableEl}
    </div>
  );
}

export const Table = Object.assign(TableRoot, {
  Caption: TableCaption,
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Empty: TableEmpty,
});
