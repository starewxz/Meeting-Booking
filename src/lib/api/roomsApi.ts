import { apiClient } from "./httpClient";
import type { Room } from "@/types/room";

export interface CreateRoomInput {
  name: string;
  description?: string;
}

export interface UpdateRoomInput {
  name?: string;
  description?: string;
}

export interface RoomsApi {
  list(): Promise<Room[]>;
  getById(roomId: string): Promise<Room>;
  create(input: CreateRoomInput): Promise<Room>;
  update(roomId: string, input: UpdateRoomInput): Promise<Room>;
  remove(roomId: string): Promise<void>;
}

export const roomsApi: RoomsApi = {
  async list() {
    const response = await apiClient.get<Room[]>("/rooms");
    return response.data;
  },

  async getById(roomId) {
    const response = await apiClient.get<Room>(`/rooms/${roomId}`);
    return response.data;
  },

  async create(input) {
    const response = await apiClient.post<Room>("/rooms", input);
    return response.data;
  },

  async update(roomId, input) {
    const response = await apiClient.patch<Room>(`/rooms/${roomId}`, input);
    return response.data;
  },

  async remove(roomId) {
    await apiClient.delete(`/rooms/${roomId}`);
  },
};
