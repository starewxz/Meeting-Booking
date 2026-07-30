import { useAsyncData } from "@/hooks";
import { bookingsApi, membersApi, roomsApi } from "@/lib/api";
import type { AsyncDataResult } from "@/hooks";
import type { Room } from "@/types/room";
import type { Booking } from "@/types/booking";
import type { RoomMemberRole } from "@/types/member";

export interface AccessibleRoomBookings {
  room: Room;
  bookings: Booking[];
  /** The current user's role in this room, used to gate booking management actions. */
  currentUserRole: RoomMemberRole | null;
}

async function loadRoomBookingsForUser(
  room: Room,
  currentUserId: string,
): Promise<AccessibleRoomBookings> {
  const [bookings, members] = await Promise.all([
    bookingsApi.listByRoom(room.id),
    membersApi.listByRoom(room.id),
  ]);

  const currentUserRole =
    members.find((member) => member.userId === currentUserId)?.role ?? null;

  return { room, bookings, currentUserRole };
}

/**
 * There is no "list my rooms" endpoint, so this fetches every room and asks
 * for its bookings and members; rooms the current user isn't a member of
 * reject with 403 and are silently dropped. What's left is exactly the set
 * of rooms the user can see a schedule for, along with their role in each
 * (used to decide whether they can edit/cancel a booking there).
 */
async function loadAccessibleRoomBookings(
  currentUserId: string,
): Promise<AccessibleRoomBookings[]> {
  const rooms = await roomsApi.list();

  const settledResults = await Promise.allSettled(
    rooms.map((room) => loadRoomBookingsForUser(room, currentUserId)),
  );

  return settledResults
    .filter(
      (result): result is PromiseFulfilledResult<AccessibleRoomBookings> =>
        result.status === "fulfilled",
    )
    .map((result) => result.value);
}

export function useAccessibleRoomBookings(
  currentUserId: string,
): AsyncDataResult<AccessibleRoomBookings[]> {
  return useAsyncData(() => loadAccessibleRoomBookings(currentUserId), [currentUserId]);
}
