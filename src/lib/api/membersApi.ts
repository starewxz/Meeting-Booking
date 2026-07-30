import { apiClient } from "./httpClient";
import type { RoomMember, RoomMemberRole } from "@/types/member";

export interface AddRoomMemberInput {
  email: string;
  role: RoomMemberRole;
}

export interface MembersApi {
  listByRoom(roomId: string): Promise<RoomMember[]>;
  add(roomId: string, input: AddRoomMemberInput): Promise<RoomMember>;
  updateRole(roomId: string, userId: string, role: RoomMemberRole): Promise<RoomMember>;
  remove(roomId: string, userId: string): Promise<void>;
}

export const membersApi: MembersApi = {
  async listByRoom(roomId) {
    const response = await apiClient.get<RoomMember[]>(`/rooms/${roomId}/members`);
    return response.data;
  },

  async add(roomId, input) {
    const response = await apiClient.post<RoomMember>(
      `/rooms/${roomId}/members`,
      input,
    );
    return response.data;
  },

  async updateRole(roomId, userId, role) {
    const response = await apiClient.patch<RoomMember>(
      `/rooms/${roomId}/members/${userId}`,
      { role },
    );
    return response.data;
  },

  async remove(roomId, userId) {
    await apiClient.delete(`/rooms/${roomId}/members/${userId}`);
  },
};
