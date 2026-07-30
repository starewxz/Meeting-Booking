import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { RoomStatusBadge } from "./RoomStatusBadge";
import { formatTimeRange } from "@/lib/utils/formatDateTime";
import { useLocale } from "@/app/providers";
import type { RoomCardData } from "../types";

export type RoomCardProps = RoomCardData;

export function RoomCard({ room, status, memberCount, nextBooking }: RoomCardProps) {
  const { t, locale } = useLocale();
  const hasAvailabilityInfo = status !== undefined;

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5 transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{room.name}</h3>
        {hasAvailabilityInfo && <RoomStatusBadge status={status} />}
      </div>

      {room.description && (
        <p className="line-clamp-2 text-sm text-text-secondary">{room.description}</p>
      )}

      {hasAvailabilityInfo && (
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm text-text-secondary">
          {memberCount !== undefined ? (
            <span className="flex items-center gap-1.5">
              <Users className="size-4" aria-hidden="true" />
              {memberCount}{" "}
              {memberCount === 1
                ? t("roomMemberCountSingular")
                : t("roomMemberCountPlural")}
            </span>
          ) : (
            <span />
          )}
          {nextBooking ? (
            <span className="truncate">
              {t("roomNextBookingPrefix")}{" "}
              {formatTimeRange(nextBooking.startAt, nextBooking.endAt, locale)}
            </span>
          ) : (
            <span>{t("roomNoUpcomingBookings")}</span>
          )}
        </div>
      )}
    </Link>
  );
}
