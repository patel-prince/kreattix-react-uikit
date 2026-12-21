import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import clsx from "clsx";
import { isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { IconButton } from "../IconButton";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import styles from "./Drawer.module.css";

export type DrawerPlacement = "left" | "right" | "top" | "bottom";
export type DrawerSize = "sm" | "md" | "lg" | "xl" | "full";

export interface DrawerOwnProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpen?: () => void;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  closable?: boolean;
  closeIcon?: ReactNode;
  closeOnBackdropClick?: boolean;
  divided?: boolean;
  className?: string;
  children?: ReactNode;
}

export type DrawerProps = DrawerOwnProps;

function DrawerHeader({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.header, className)} {...props}>
      {children}
    </div>
  );
}

function DrawerBody({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.body, className)} {...props}>
      {children}
    </div>
  );
}

function DrawerFooter({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={clsx(styles.footer, className)} {...props}>
      {children}
    </div>
  );
}

function DrawerRoot(rawProps: DrawerProps) {
  const {
    open,
    defaultOpen,
    onOpenChange,
    onOpen,
    onClose,
    title,
    description,
    footer,
    placement,
    size,
    closable,
    closeIcon,
    closeOnBackdropClick,
    divided,
    className,
    children,
  } = useComponentProps("Drawer", rawProps, {
    placement: "right",
    size: "md",
    closable: true,
    closeOnBackdropClick: true,
    divided: true,
  });
  const portalContainer = usePortalContainer();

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
      <BaseDialog.Portal container={portalContainer ?? undefined}>
        <BaseDialog.Backdrop className={styles.backdrop} />
        <BaseDialog.Popup
          className={clsx(
            styles.popup,
            styles[`placement-${placement}`],
            styles[`size-${size}`],
            divided && styles.divided,
            className,
          )}
        >
          {title || description || closable ? (
            <div className={styles.header}>
              <div className={styles.titleWrap}>
                {title ? <BaseDialog.Title className={styles.title}>{title}</BaseDialog.Title> : null}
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
                        aria-label="Close drawer"
                        icon={
                          closeIcon ?? (
                            <svg
                              width="24"
                              height="24"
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
                  aria-label="Close drawer"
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

export const Drawer = Object.assign(DrawerRoot, {
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter,
});
