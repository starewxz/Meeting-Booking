import { apiClient } from "./httpClient";
import type { BookingParticipant } from "@/types/booking";

export interface BookingParticipantsApi {
  listByBooking(bookingId: string): Promise<BookingParticipant[]>;
  join(bookingId: string): Promise<BookingParticipant>;
  leave(bookingId: string): Promise<void>;
}

export const bookingParticipantsApi: BookingParticipantsApi = {
  async listByBooking(bookingId) {
    const response = await apiClient.get<BookingParticipant[]>(
      `/bookings/${bookingId}/participants`,
    );
    return response.data;
  },

  async join(bookingId) {
    const response = await apiClient.post<BookingParticipant>(
      `/bookings/${bookingId}/join`,
    );
    return response.data;
  },

  async leave(bookingId) {
    await apiClient.delete(`/bookings/${bookingId}/leave`);
  },
};
