import type { User } from "./user";

export type RoomMemberRole = "ADMIN" | "USER";

export interface RoomMember {
  id: string;
  roomId: string;
  userId: string;
  role: RoomMemberRole;
  createdAt: string;
  /** Only populated by endpoints that load the user relation (e.g. list). */
  user?: User;
}
