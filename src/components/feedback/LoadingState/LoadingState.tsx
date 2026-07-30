import { Loader2 } from "lucide-react";
import { useLocale } from "@/app/providers";

export interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message }: LoadingStateProps) {
  const { t } = useLocale();

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-text-secondary">
      <Loader2 className="size-6 animate-spin text-accent" aria-hidden="true" />
      <p className="text-sm">{message ?? t("commonLoading")}</p>
    </div>
  );
}
