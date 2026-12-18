import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import clsx from "clsx";
import { isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import type { Radius } from "../../types/common";
import { IconButton } from "../IconButton";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Modal.module.css";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";
export type ModalRadius = Radius;

export interface ModalOwnProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpen?: () => void;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  radius?: ModalRadius;
  centered?: boolean;
  closable?: boolean;
  closeIcon?: ReactNode;
  closeOnBackdropClick?: boolean;
  divided?: boolean;
  className?: string;
  children?: ReactNode;
}

export type ModalProps = ModalOwnProps;

function ModalHeader({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.header, className)} {...props}>
      {children}
    </div>
  );
}

function ModalBody({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.body, className)} {...props}>
      {children}
    </div>
  );
}

function ModalFooter({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.footer, className)} {...props}>
      {children}
    </div>
  );
}

function ModalRoot(rawProps: ModalProps) {
  const {
    open,
    defaultOpen,
    onOpenChange,
    onOpen,
    onClose,
    title,
    description,
    footer,
    size,
    radius,
    centered,
    closable,
    closeIcon,
    closeOnBackdropClick,
    divided,
    className,
    children,
  } = useComponentProps("Modal", rawProps, {
    size: "md",
    radius: "lg",
    centered: true,
    closable: true,
    closeOnBackdropClick: true,
    divided: true,
  });

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange?.(nextOpen);
    if (nextOpen) onOpen?.();
    else onClose?.();
  };

  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
      disablePointerDismissal={!closeOnBackdropClick}
    >
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.backdrop} />
        <BaseDialog.Popup
          className={clsx(
            styles.popup,
            styles[`size-${size}`],
            styles[`radius-${radius}`],
            centered && styles.centered,
            divided && styles.divided,
            className,
          )}
        >
          {title || description || closable ? (
            <div className={styles.header}>
              <div className={styles.titleWrap}>
                {title ? (
                  <BaseDialog.Title className={styles.title}>{title}</BaseDialog.Title>
                ) : null}
                {description ? (
                  <BaseDialog.Description className={styles.description}>
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              {closable ? (
                <BaseDialog.Close
                  render={
                    isValidElement(closeIcon) ? (
                      (closeIcon as ReactElement)
                    ) : (
                      <IconButton
                        variant="ghost"
                        color="neutral"
                        size="sm"
                        aria-label="Close modal"
                        icon={
                          closeIcon ?? (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M20 4 4 20" />
                              <path d="M4 4 20 20" />
                            </svg>
                          )
                        }
                      />
                    )
                  }
                  aria-label="Close modal"
                />
              ) : null}
            </div>
          ) : null}
          {children ? <div className={styles.body}>{children}</div> : null}
          {footer ? <div className={styles.footer}>{footer}</div> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});
