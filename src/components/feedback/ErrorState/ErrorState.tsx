import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/app/providers";

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  const { t } = useLocale();

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-border py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-danger-subtle">
        <AlertTriangle className="size-6 text-danger" aria-hidden="true" />
      </div>
      <div>
        <p className="text-sm font-medium text-text-primary">
          {title ?? t("commonSomethingWentWrong")}
        </p>
        {description && (
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            {description}
          </p>
        )}
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          {t("commonTryAgain")}
        </Button>
      )}
    </div>
  );
}
