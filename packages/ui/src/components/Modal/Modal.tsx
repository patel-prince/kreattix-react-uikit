import clsx from "clsx";
import type { Radius } from "../../types/common";
import {
  OverlayDialog,
  OverlayHeader,
  OverlayBody,
  OverlayFooter,
  OverlayClose,
  type OverlayOwnProps,
  type OverlayProps,
} from "../../internal/OverlayDialog";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Modal.module.css";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";
export type ModalRadius = Radius;

export interface ModalOwnProps extends OverlayOwnProps {
  size?: ModalSize;
  radius?: ModalRadius;
  centered?: boolean;
}

export type ModalProps = ModalOwnProps & OverlayProps;

function ModalRoot(rawProps: ModalProps) {
  const { size, radius, centered, ...props } = useComponentProps("Modal", rawProps, {
    size: "md",
    radius: "lg",
    centered: true,
    closable: true,
    closeOnBackdropClick: true,
    closeOnEscape: true,
    divided: true,
  });
  return (
    <OverlayDialog
      {...props}
      popupClassName={clsx(
        styles.popup,
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        centered && styles.centered,
      )}
    />
  );
}

export const Modal = Object.assign(ModalRoot, {
  Header: OverlayHeader,
  Body: OverlayBody,
  Footer: OverlayFooter,
  Close: OverlayClose,
});
