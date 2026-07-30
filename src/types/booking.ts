import type { User } from "./user";

export type BookingStatus = "ACTIVE" | "CANCELLED";

export interface Booking {
  id: string;
  roomId: string;
  userId: string;
  title: string;
  description: string | null;
  startAt: string;
  endAt: string;
  cancelledAt: string | null;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BookingParticipant {
  id: string;
  bookingId: string;
  userId: string;
  createdAt: string;
  /** Only populated by endpoints that load the user relation (e.g. list). */
  user?: User;
}
