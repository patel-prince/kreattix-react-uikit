import { Toast as BaseToast } from "@base-ui/react/toast";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Radius } from "../../types/common";
import { usePortalContainer } from "../ThemeProvider";
import styles from "./Toast.module.css";

export type ToastPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center";

export type ToastType = "default" | "info" | "success" | "warning" | "danger";
export type ToastVariant = "accent" | "soft" | "solid" | "outline" | "subtle";
export type ToastRadius = Radius;

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  type?: ToastType;
  variant?: ToastVariant;
  closable?: boolean;
  duration?: number;
}

export interface ToastProviderProps {
  position?: ToastPosition;
  variant?: ToastVariant;
  radius?: ToastRadius;
  closable?: boolean;
  limit?: number;
  timeout?: number;
  children: ReactNode;
}

function ToastList({
  position,
  variant,
  radius,
  closable,
}: {
  position: ToastPosition;
  variant: ToastVariant;
  radius: ToastRadius;
  closable: boolean;
}) {
  const { toasts } = BaseToast.useToastManager();
  const portalContainer = usePortalContainer();

  return (
    <BaseToast.Portal container={portalContainer ?? undefined}>
      <BaseToast.Viewport
        className={clsx(styles.viewport, styles[`position-${position}`], styles[`radius-${radius}`])}
      >
        {toasts.map((t) => {
          const toastType = (t.type as ToastType | undefined) ?? "default";
          const toastVariant = (t.data as { variant?: ToastVariant } | undefined)?.variant ?? variant;
          const isClosable = (t.data as { closable?: boolean } | undefined)?.closable ?? closable;
          return (
            <BaseToast.Root
              key={t.id}
              toast={t}
              className={clsx(
                styles.toast,
                styles[`variant-${toastVariant}`],
                toastType !== "default" && styles[`type-${toastType}`],
              )}
            >
              <div className={styles.content}>
                {t.title ? <BaseToast.Title className={styles.title}>{t.title}</BaseToast.Title> : null}
                {t.description ? (
                  <BaseToast.Description className={styles.description}>
                    {t.description}
                  </BaseToast.Description>
                ) : null}
              </div>
              {isClosable ? (
                <BaseToast.Close className={styles.closeBtn} aria-label="Close notification">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </BaseToast.Close>
              ) : null}
            </BaseToast.Root>
          );
        })}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

export function ToastProvider({
  position = "bottom-right",
  variant = "accent",
  radius = "lg",
  closable = true,
  limit = 5,
  timeout = 4000,
  children,
}: ToastProviderProps) {
  return (
    <BaseToast.Provider limit={limit} timeout={timeout}>
      {children}
      <ToastList position={position} variant={variant} radius={radius} closable={closable} />
    </BaseToast.Provider>
  );
}

export function useToast() {
  const manager = BaseToast.useToastManager();

  const show = (opts: ToastOptions) =>
    manager.add({
      title: opts.title,
      description: opts.description,
      type: opts.type ?? "default",
      timeout: opts.duration,
      data:
        opts.variant !== undefined || opts.closable !== undefined
          ? { variant: opts.variant, closable: opts.closable }
          : undefined,
    });

  return {
    toast: show,
    info: (opts: Omit<ToastOptions, "type">) => show({ ...opts, type: "info" }),
    success: (opts: Omit<ToastOptions, "type">) => show({ ...opts, type: "success" }),
    warning: (opts: Omit<ToastOptions, "type">) => show({ ...opts, type: "warning" }),
    error: (opts: Omit<ToastOptions, "type">) => show({ ...opts, type: "danger" }),
    dismiss: (id: string) => manager.close(id),
  };
}
