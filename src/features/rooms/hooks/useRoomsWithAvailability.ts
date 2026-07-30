import { useAsyncData } from "@/hooks";
import { bookingsApi, membersApi, roomsApi } from "@/lib/api";
import type { AsyncDataResult } from "@/hooks";
import type { Booking } from "@/types/booking";
import type { RoomMember } from "@/types/member";
import type { Room } from "@/types/room";
import { getRoomAvailabilityStatus, getUpcomingBookingsForRoom } from "../utils";
import type { RoomCardData } from "../types";

async function loadRoomAvailability(
  room: Room,
): Promise<{ bookings: Booking[]; members: RoomMember[] }> {
  const [bookings, members] = await Promise.all([
    bookingsApi.listByRoom(room.id),
    membersApi.listByRoom(room.id),
  ]);
  return { bookings, members };
}

/**
 * Bookings and members are only visible to room members, so a room the
 * current user hasn't joined 403s here. Rather than dropping those rooms
 * from the list (they should still be browsable) or failing the whole page,
 * each room degrades independently to a plain card with no availability info.
 */
async function loadRoomsWithAvailability(): Promise<RoomCardData[]> {
  const rooms = await roomsApi.list();

  const settledResults = await Promise.allSettled(
    rooms.map((room) => loadRoomAvailability(room)),
  );

  return rooms.map((room, index) => {
    const result = settledResults[index];
    if (result.status !== "fulfilled") {
      return { room };
    }

    const { bookings, members } = result.value;
    return {
      room,
      status: getRoomAvailabilityStatus(room.id, bookings),
      memberCount: members.length,
      nextBooking: getUpcomingBookingsForRoom(room.id, bookings)[0],
    };
  });
}

export function useRoomsWithAvailability(): AsyncDataResult<RoomCardData[]> {
  return useAsyncData(loadRoomsWithAvailability, []);
}
