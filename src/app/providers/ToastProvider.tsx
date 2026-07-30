import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ToastViewport } from "@/components/feedback/Toast";
import { ToastContext } from "./ToastContext";
import type { ToastMessage, ToastVariant } from "./ToastContext";

const TOAST_DURATION_MS = 5000;

export interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (variant: ToastVariant, message: string) => {
      const id = crypto.randomUUID();
      setToasts((previous) => [...previous, { id, variant, message }]);
      window.setTimeout(() => dismissToast(id), TOAST_DURATION_MS);
    },
    [dismissToast],
  );

  const showSuccessToast = useCallback(
    (message: string) => showToast("success", message),
    [showToast],
  );

  const showErrorToast = useCallback(
    (message: string) => showToast("error", message),
    [showToast],
  );

  const contextValue = useMemo(
    () => ({ showSuccessToast, showErrorToast }),
    [showSuccessToast, showErrorToast],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}
