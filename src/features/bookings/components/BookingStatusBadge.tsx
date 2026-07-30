import { Badge } from "@/components/ui/Badge";
import { useLocale } from "@/app/providers";

export interface BookingStatusBadgeProps {
  isCancelled: boolean;
}

export function BookingStatusBadge({ isCancelled }: BookingStatusBadgeProps) {
  const { t } = useLocale();

  return isCancelled ? (
    <Badge variant="danger">{t("bookingStatusCancelled")}</Badge>
  ) : (
    <Badge variant="success">{t("bookingStatusConfirmed")}</Badge>
  );
}
