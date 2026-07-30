import { apiClient } from "./httpClient";
import type { Booking } from "@/types/booking";

export interface CreateBookingInput {
  roomId: string;
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
}

export interface UpdateBookingInput {
  title?: string;
  description?: string;
  startAt?: string;
  endAt?: string;
}

export interface BookingsApi {
  listByRoom(roomId: string): Promise<Booking[]>;
  getById(bookingId: string): Promise<Booking>;
  create(input: CreateBookingInput): Promise<Booking>;
  update(bookingId: string, input: UpdateBookingInput): Promise<Booking>;
  cancel(bookingId: string): Promise<void>;
}

export const bookingsApi: BookingsApi = {
  async listByRoom(roomId) {
    const response = await apiClient.get<Booking[]>(`/rooms/${roomId}/bookings`);
    return response.data;
  },

  async getById(bookingId) {
    const response = await apiClient.get<Booking>(`/bookings/${bookingId}`);
    return response.data;
  },

  async create(input) {
    const response = await apiClient.post<Booking>("/bookings", input);
    return response.data;
  },

  async update(bookingId, input) {
    const response = await apiClient.patch<Booking>(`/bookings/${bookingId}`, input);
    return response.data;
  },

  async cancel(bookingId) {
    await apiClient.delete(`/bookings/${bookingId}`);
  },
};
