import { Progress as BaseProgress } from "@base-ui/react/progress";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Progress.module.css";

export type ProgressColor = SemanticColor;
export type ProgressSize = Size;
export type ProgressRadius = Radius;

export interface ProgressOwnProps {
  value?: number | null;
  max?: number;
  color?: ProgressColor;
  size?: ProgressSize;
  radius?: ProgressRadius;
  label?: ReactNode;
  showValue?: boolean;
  renderValue?: (value: number | null, max: number) => ReactNode;
  striped?: boolean;
  animated?: boolean;
  softTrack?: boolean;
  className?: string;
}

export type ProgressProps = ProgressOwnProps;

export function Progress(rawProps: ProgressProps) {
  const {
    value,
    max,
    color,
    size,
    radius,
    label,
    showValue,
    renderValue,
    striped,
    animated,
    softTrack,
    className,
  } = useComponentProps("Progress", rawProps, {
    value: 0,
    max: 100,
    size: "md",
    radius: "full",
    showValue: false,
    striped: false,
    animated: false,
    softTrack: false,
  });

  return (
    <BaseProgress.Root
      value={value}
      max={max}
      className={clsx(
        styles.root,
        color && styles[`color-${color}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        striped && styles.striped,
        animated && styles.animated,
        softTrack && styles.softTrack,
        className,
      )}
    >
      {label || showValue || renderValue ? (
        <div className={styles.header}>
          {label ? <BaseProgress.Label className={styles.label}>{label}</BaseProgress.Label> : <span />}
          {renderValue ? (
            <span className={styles.value}>{renderValue(value ?? null, max)}</span>
          ) : showValue && value !== null ? (
            <BaseProgress.Value className={styles.value} />
          ) : null}
        </div>
      ) : null}
      <BaseProgress.Track className={styles.track}>
        <BaseProgress.Indicator className={styles.indicator} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
