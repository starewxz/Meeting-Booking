import type { RoomMember } from "@/types/member";
import type { RoomMemberWithUser } from "./types";

/**
 * Endpoints that list members always include the user relation; this just
 * narrows the type so components don't need optional chaining on `user`.
 */
export function hasUser(member: RoomMember): member is RoomMemberWithUser {
  return member.user !== undefined;
}
