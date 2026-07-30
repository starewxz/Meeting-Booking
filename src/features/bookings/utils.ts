import type { Booking, BookingParticipant } from "@/types/booking";
import { isSameDay } from "@/lib/utils/formatDateTime";

export function getBookingsForDate(bookings: Booking[], date: Date): Booking[] {
  return bookings
    .filter((booking) => isSameDay(booking.startAt, date.toISOString()))
    .sort(
      (first, second) =>
        new Date(first.startAt).getTime() - new Date(second.startAt).getTime(),
    );
}

export type BookingParticipantWithUser = BookingParticipant & {
  user: NonNullable<BookingParticipant["user"]>;
};

/**
 * The participants endpoint always includes the user relation; this just
 * narrows the type so components don't need optional chaining on `user`.
 */
export function hasParticipantUser(
  participant: BookingParticipant,
): participant is BookingParticipantWithUser {
  return participant.user !== undefined;
}
