import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { DialogRootChangeEventDetails } from "@base-ui/react/dialog";
import clsx from "clsx";
import {
  useContext,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { IconButton } from "../components/IconButton";
import { usePortalContainer } from "../components/ThemeProvider";
import styles from "./OverlayDialog.module.css";
import {
  OverlayStackContext,
  OverlayHeader,
  OverlayBody,
  OverlayFooter,
  isLegacyCloseButton,
  DefaultCloseIcon,
} from "./OverlayParts";
export { OverlayHeader, OverlayBody, OverlayFooter } from "./OverlayParts";
import { useOverlayScrollLockCompensation } from "./useOverlayScrollLockCompensation";

type PopupProps = ComponentPropsWithRef<typeof BaseDialog.Popup>;

export interface OverlayOwnProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, eventDetails: DialogRootChangeEventDetails) => void;
  onOpen?: () => void;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  closable?: boolean;
  closeIcon?: ReactNode;
  closeButton?: ReactElement;
  closeLabel?: string;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  divided?: boolean;
  className?: string;
  children?: ReactNode;
  trigger?: ReactElement;
  keepMounted?: boolean;
  initialFocus?: PopupProps["initialFocus"];
  finalFocus?: PopupProps["finalFocus"];
  popupRef?: PopupProps["ref"];
  style?: PopupProps["style"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

export type OverlayProps = OverlayOwnProps &
  Omit<
    ComponentPropsWithRef<typeof BaseDialog.Root>,
    keyof OverlayOwnProps | "disablePointerDismissal"
  >;

export function OverlayDialog({
  popupClassName,
  open,
  defaultOpen,
  onOpenChange,
  onOpen,
  onClose,
  title,
  description,
  footer,
  closable = true,
  closeIcon,
  closeButton,
  closeLabel = "Close modal",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  divided = true,
  className,
  children,
  trigger,
  keepMounted,
  initialFocus,
  finalFocus,
  popupRef,
  style,
  modal = true,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  ...rootProps
}: OverlayProps & { popupClassName?: string }) {
  const portalContainer = usePortalContainer();
  useOverlayScrollLockCompensation(portalContainer);
  const depth = useContext(OverlayStackContext);
  const layerStyle = {
    "--kx-overlay-depth": depth,
  } as CSSProperties;
  const handleOpenChange = (nextOpen: boolean, details: DialogRootChangeEventDetails) => {
    if (!nextOpen && !closeOnEscape && details.reason === "escape-key") {
      details.cancel();
      return;
    }
    onOpenChange?.(nextOpen, details);
    if (details.isCanceled) return;
    if (nextOpen) onOpen?.();
    else onClose?.();
  };
  const hasTitle = title != null && title !== false && title !== "";
  const hasDescription = description != null && description !== false && description !== "";
  const renderClose =
    closeButton ??
    (isLegacyCloseButton(closeIcon) ? (
      closeIcon
    ) : (
      <IconButton
        variant="ghost"
        color="neutral"
        size="sm"
        aria-label={closeLabel}
        icon={closeIcon ?? <DefaultCloseIcon />}
      />
    ));

  return (
    <BaseDialog.Root
      {...rootProps}
      modal={modal}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
      disablePointerDismissal={!closeOnBackdropClick}
    >
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <OverlayStackContext.Provider value={depth + 1}>
        <BaseDialog.Portal
          container={portalContainer ?? undefined}
          keepMounted={keepMounted}
          style={layerStyle}
        >
          {modal === true && (
            <BaseDialog.Backdrop
              forceRender
              className={styles.backdrop}
              data-kx-overlay-backdrop={depth}
            />
          )}
          <BaseDialog.Popup
            data-kx-overlay-depth={depth}
            ref={popupRef}
            style={style}
            initialFocus={initialFocus}
            finalFocus={finalFocus}
            aria-label={ariaLabel ?? (!hasTitle && !ariaLabelledby ? "Modal" : undefined)}
            {...(ariaLabelledby !== undefined ? { "aria-labelledby": ariaLabelledby } : {})}
            {...(ariaDescribedby !== undefined ? { "aria-describedby": ariaDescribedby } : {})}
            className={clsx(styles.popup, popupClassName, divided && styles.divided, className)}
          >
            {(hasTitle || hasDescription || closable) && (
              <OverlayHeader>
                <div className={styles.titleWrap}>
                  {hasTitle && (
                    <BaseDialog.Title className={styles.title}>{title}</BaseDialog.Title>
                  )}
                  {hasDescription && (
                    <BaseDialog.Description className={styles.description}>
                      {description}
                    </BaseDialog.Description>
                  )}
                </div>
                {closable && <BaseDialog.Close render={renderClose} aria-label={closeLabel} />}
              </OverlayHeader>
            )}
            {children != null && <OverlayBody>{children}</OverlayBody>}
            {footer != null && <OverlayFooter>{footer}</OverlayFooter>}
          </BaseDialog.Popup>
        </BaseDialog.Portal>
      </OverlayStackContext.Provider>
    </BaseDialog.Root>
  );
}

export const OverlayClose = BaseDialog.Close;
