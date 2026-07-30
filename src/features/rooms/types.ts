import type { Booking } from "@/types/booking";
import type { Room } from "@/types/room";

export type RoomAvailabilityStatus = "available" | "booked";

export interface RoomCardData {
  room: Room;
  /** Omitted when availability data hasn't been fetched for this room. */
  status?: RoomAvailabilityStatus;
  memberCount?: number;
  nextBooking?: Booking;
}

export interface RoomFormValues {
  name: string;
  description: string;
}
