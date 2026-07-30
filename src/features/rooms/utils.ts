import type { Booking } from "@/types/booking";
import type { RoomAvailabilityStatus } from "./types";

export function getRoomAvailabilityStatus(
  roomId: string,
  bookings: Booking[],
): RoomAvailabilityStatus {
  const now = new Date();

  const isCurrentlyBooked = bookings.some((booking) => {
    if (booking.roomId !== roomId || booking.cancelledAt) return false;
    return now >= new Date(booking.startAt) && now < new Date(booking.endAt);
  });

  return isCurrentlyBooked ? "booked" : "available";
}

export function getUpcomingBookingsForRoom(
  roomId: string,
  bookings: Booking[],
): Booking[] {
  const now = new Date();

  return bookings
    .filter(
      (booking) =>
        booking.roomId === roomId &&
        !booking.cancelledAt &&
        new Date(booking.endAt) >= now,
    )
    .sort(
      (first, second) =>
        new Date(first.startAt).getTime() - new Date(second.startAt).getTime(),
    );
}
