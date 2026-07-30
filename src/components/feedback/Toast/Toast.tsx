import { CheckCircle2, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useLocale } from "@/app/providers";
import type { ToastMessage } from "@/app/providers/ToastContext";

export interface ToastProps {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  const { t } = useLocale();
  const isSuccess = toast.variant === "success";

  return (
    <div
      role="status"
      className={cn(
        "flex w-full max-w-sm items-start gap-3 rounded-card border bg-surface p-4 shadow-lg",
        isSuccess ? "border-success/30" : "border-danger/30",
      )}
    >
      {isSuccess ? (
        <CheckCircle2
          className="mt-0.5 size-5 shrink-0 text-success"
          aria-hidden="true"
        />
      ) : (
        <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
      )}
      <p className="flex-1 text-sm text-text-primary">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label={t("commonDismiss")}
        className="shrink-0 rounded-md p-1 text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
