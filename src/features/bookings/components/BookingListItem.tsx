import { Clock, Users } from "lucide-react";
import type { ReactNode } from "react";
import { BookingStatusBadge } from "./BookingStatusBadge";
import { formatTimeRange } from "@/lib/utils/formatDateTime";
import { cn } from "@/lib/utils/cn";
import { useLocale } from "@/app/providers";
import type { Booking } from "@/types/booking";

export interface BookingListItemProps {
  booking: Booking;
  roomName?: string;
  participantNames: string[];
  actions?: ReactNode;
}

export function BookingListItem({
  booking,
  roomName,
  participantNames,
  actions,
}: BookingListItemProps) {
  const { locale } = useLocale();
  const isCancelled = booking.status === "CANCELLED";

  return (
    <li
      className={cn(
        "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between",
        isCancelled && "opacity-60",
      )}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-medium text-text-primary">
            {booking.title}
          </p>
          <BookingStatusBadge isCancelled={isCancelled} />
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {formatTimeRange(booking.startAt, booking.endAt, locale)}
          </span>
          {roomName && <span>{roomName}</span>}
          {participantNames.length > 0 && (
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5" aria-hidden="true" />
              {participantNames.join(", ")}
            </span>
          )}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </li>
  );
}
