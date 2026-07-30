import { CalendarClock } from "lucide-react";
import { EmptyState } from "@/components/feedback";
import { BookingRow } from "@/features/bookings";
import { useLocale } from "@/app/providers";
import type { Booking } from "@/types/booking";

export interface TodaysScheduleEntry {
  booking: Booking;
  roomName?: string;
}

export interface TodaysScheduleListProps {
  entries: TodaysScheduleEntry[];
}

export function TodaysScheduleList({ entries }: TodaysScheduleListProps) {
  const { t } = useLocale();

  if (entries.length === 0) {
    return (
      <EmptyState
        icon={CalendarClock}
        title={t("dashboardTodaysScheduleEmptyTitle")}
        description={t("dashboardTodaysScheduleEmptyDescription")}
      />
    );
  }

  return (
    <ul className="divide-y divide-border">
      {entries.map((entry) => (
        <BookingRow
          key={entry.booking.id}
          booking={entry.booking}
          roomName={entry.roomName}
          canManage={false}
        />
      ))}
    </ul>
  );
}
