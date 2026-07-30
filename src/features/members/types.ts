import type { RoomMember, RoomMemberRole } from "@/types/member";

export type RoomMemberWithUser = RoomMember & { user: NonNullable<RoomMember["user"]> };

export interface AddMemberFormValues {
  email: string;
  role: RoomMemberRole;
}
