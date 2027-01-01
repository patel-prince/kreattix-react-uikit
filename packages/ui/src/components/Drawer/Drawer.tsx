import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import clsx from "clsx";
import {
  Fragment,
  useContext,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  OverlayHeader,
  OverlayBody,
  OverlayFooter,
  OverlayStackContext,
  DefaultCloseIcon,
  isLegacyCloseButton,
} from "../../internal/OverlayParts";
import { useOverlayScrollLockCompensation } from "../../internal/useOverlayScrollLockCompensation";
import { useComponentProps, usePortalContainer } from "../ThemeProvider";
import { IconButton } from "../IconButton";
import shared from "../../internal/OverlayDialog.module.css";
import styles from "./Drawer.module.css";

export type DrawerPlacement = "left" | "right" | "top" | "bottom";
export type DrawerSize = "sm" | "md" | "lg" | "xl" | "full";

type PopupProps = ComponentPropsWithRef<typeof BaseDrawer.Popup>;
type RootProps = ComponentPropsWithRef<typeof BaseDrawer.Root>;

export interface DrawerOwnProps {
  placement?: DrawerPlacement;
  size?: DrawerSize;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: RootProps["onOpenChange"];
  onOpen?: () => void;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  trigger?: ReactElement;
  closable?: boolean;
  closeIcon?: ReactNode;
  closeButton?: ReactElement;
  closeLabel?: string;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  /** Enable the native Drawer swipe-to-dismiss interaction. */
  swipeToClose?: boolean;
  /** Opt in to Base UI virtual keyboard handling for a bottom sheet. */
  virtualKeyboardAware?: boolean;
  /** Optional native Drawer.SwipeArea, rendered outside the popup. */
  swipeArea?: ReactElement;
  divided?: boolean;
  keepMounted?: boolean;
  initialFocus?: PopupProps["initialFocus"];
  finalFocus?: PopupProps["finalFocus"];
  popupRef?: PopupProps["ref"];
  className?: string;
  style?: PopupProps["style"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

export type DrawerProps = DrawerOwnProps &
  Pick<
    RootProps,
    | "modal"
    | "onOpenChangeComplete"
    | "actionsRef"
    | "handle"
    | "triggerId"
    | "defaultTriggerId"
    | "swipeDirection"
    | "snapPoints"
    | "snapPoint"
    | "defaultSnapPoint"
    | "snapToSequentialPoints"
    | "onSnapPointChange"
  >;

const swipeDirection = { left: "left", right: "right", top: "up", bottom: "down" } as const;

function DrawerRoot(rawProps: DrawerProps) {
  const {
    placement,
    size,
    open,
    defaultOpen,
    onOpenChange,
    onOpen,
    onClose,
    title,
    description,
    footer,
    children,
    trigger,
    closable,
    closeIcon,
    closeButton,
    closeLabel = "Close drawer",
    closeOnBackdropClick,
    closeOnEscape,
    swipeToClose,
    virtualKeyboardAware = false,
    swipeArea,
    swipeDirection: requestedSwipeDirection,
    snapPoints,
    divided,
    keepMounted,
    initialFocus,
    finalFocus,
    popupRef,
    className,
    style,
    modal = true,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
    ...rootProps
  } = useComponentProps("Drawer", rawProps, {
    placement: "right",
    size: "md",
    closable: true,
    closeOnBackdropClick: true,
    closeOnEscape: true,
    swipeToClose: true,
    divided: true,
  });
  const portalContainer = usePortalContainer();
  useOverlayScrollLockCompensation(portalContainer);
  const depth = useContext(OverlayStackContext);
  const handleOpenChange: NonNullable<RootProps["onOpenChange"]> = (next, details) => {
    if (
      !next &&
      ((!closeOnEscape && details.reason === "escape-key") ||
        (!swipeToClose && details.reason === "swipe"))
    ) {
      details.cancel();
      return;
    }
    onOpenChange?.(next, details);
    if (details.isCanceled) return;
    if (next) onOpen?.();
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
  const KeyboardProvider = virtualKeyboardAware ? BaseDrawer.VirtualKeyboardProvider : Fragment;
  const layers = {
    "--kx-overlay-depth": depth,
  } as CSSProperties;

  return (
    <BaseDrawer.Root
      {...rootProps}
      modal={modal}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
      disablePointerDismissal={!closeOnBackdropClick}
      swipeDirection={requestedSwipeDirection ?? swipeDirection[placement]}
      snapPoints={snapPoints}
    >
      {trigger && <BaseDrawer.Trigger render={trigger} />}
      {swipeArea}
      <OverlayStackContext.Provider value={depth + 1}>
        <KeyboardProvider>
          <BaseDrawer.Portal
            container={portalContainer ?? undefined}
            keepMounted={keepMounted}
            style={layers}
          >
            {modal === true && (
              <BaseDrawer.Backdrop
                forceRender
                className={shared.backdrop}
                data-kx-overlay-backdrop={depth}
              />
            )}
            <BaseDrawer.Viewport className={styles.viewport}>
              <BaseDrawer.Popup
                data-kx-overlay-depth={depth}
                data-kx-drawer-placement={placement}
                data-base-ui-swipe-ignore={!swipeToClose ? "" : undefined}
                ref={popupRef}
                style={style}
                initialFocus={initialFocus}
                finalFocus={finalFocus}
                aria-label={ariaLabel ?? (!hasTitle && !ariaLabelledby ? "Drawer" : undefined)}
                {...(ariaLabelledby !== undefined ? { "aria-labelledby": ariaLabelledby } : {})}
                {...(ariaDescribedby !== undefined ? { "aria-describedby": ariaDescribedby } : {})}
                className={clsx(
                  shared.popup,
                  styles.popup,
                  placement === "bottom" && !!snapPoints?.length && styles.snapPoints,
                  styles[`placement-${placement}`],
                  styles[`size-${size}`],
                  divided && shared.divided,
                  className,
                )}
              >
                {(hasTitle || hasDescription || closable) && (
                  <OverlayHeader>
                    <div className={shared.titleWrap}>
                      {hasTitle && (
                        <BaseDrawer.Title className={shared.title}>{title}</BaseDrawer.Title>
                      )}
                      {hasDescription && (
                        <BaseDrawer.Description className={shared.description}>
                          {description}
                        </BaseDrawer.Description>
                      )}
                    </div>
                    {closable && <BaseDrawer.Close render={renderClose} aria-label={closeLabel} />}
                  </OverlayHeader>
                )}
                {children != null && (
                  <BaseDrawer.Content className={shared.body}>{children}</BaseDrawer.Content>
                )}
                {footer != null && <OverlayFooter>{footer}</OverlayFooter>}
              </BaseDrawer.Popup>
            </BaseDrawer.Viewport>
          </BaseDrawer.Portal>
        </KeyboardProvider>
      </OverlayStackContext.Provider>
    </BaseDrawer.Root>
  );
}

export const Drawer = Object.assign(DrawerRoot, {
  Header: OverlayHeader,
  Body: OverlayBody,
  Footer: OverlayFooter,
  Close: BaseDrawer.Close,
  Provider: BaseDrawer.Provider,
  Indent: BaseDrawer.Indent,
  IndentBackground: BaseDrawer.IndentBackground,
  SwipeArea: BaseDrawer.SwipeArea,
  Trigger: BaseDrawer.Trigger,
  VirtualKeyboardProvider: BaseDrawer.VirtualKeyboardProvider,
  createHandle: BaseDrawer.createHandle,
  /** Full native primitive anatomy for advanced custom compositions. */
  Primitives: BaseDrawer,
});
