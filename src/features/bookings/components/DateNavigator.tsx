import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatFullDate } from "@/lib/utils/formatDateTime";
import { useLocale } from "@/app/providers";

export interface DateNavigatorProps {
  selectedDate: Date;
  onSelectPreviousDay: () => void;
  onSelectNextDay: () => void;
  onSelectToday: () => void;
}

export function DateNavigator({
  selectedDate,
  onSelectPreviousDay,
  onSelectNextDay,
  onSelectToday,
}: DateNavigatorProps) {
  const { t, locale } = useLocale();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onSelectPreviousDay}
        aria-label={t("dateNavigatorPreviousDay")}
        className="rounded-md border border-border p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>
      <p className="min-w-40 text-center text-sm font-medium text-text-primary">
        {formatFullDate(selectedDate.toISOString(), locale)}
      </p>
      <button
        type="button"
        onClick={onSelectNextDay}
        aria-label={t("dateNavigatorNextDay")}
        className="rounded-md border border-border p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onSelectToday}
        className="rounded-md border border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        {t("dateNavigatorToday")}
      </button>
    </div>
  );
}
