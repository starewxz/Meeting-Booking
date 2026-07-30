import { Badge } from "@/components/ui/Badge";
import { useLocale } from "@/app/providers";
import type { RoomAvailabilityStatus } from "../types";

export interface RoomStatusBadgeProps {
  status: RoomAvailabilityStatus;
}

export function RoomStatusBadge({ status }: RoomStatusBadgeProps) {
  const { t } = useLocale();

  if (status === "booked") {
    return <Badge variant="warning">{t("roomStatusBooked")}</Badge>;
  }

  return <Badge variant="success">{t("roomStatusAvailable")}</Badge>;
}
