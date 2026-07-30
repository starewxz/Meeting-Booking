import { useAuth, useLocale, useToast } from "@/app/providers";
import { useAsyncAction, useAsyncData } from "@/hooks";
import { bookingParticipantsApi, resolveErrorMessage } from "@/lib/api";
import type { Booking } from "@/types/booking";
import { BookingListItem } from "./BookingListItem";
import { BookingActions } from "./BookingActions";
import { hasParticipantUser } from "../utils";

export interface BookingRowProps {
  booking: Booking;
  roomName?: string;
  canManage: boolean;
  onEditRequested?: (booking: Booking) => void;
  onCancelRequested?: (booking: Booking) => void;
}

/**
 * Owns the participants fetch and join/leave mutations for a single
 * booking, so BookingListItem itself can stay a plain display component.
 */
export function BookingRow({
  booking,
  roomName,
  canManage,
  onEditRequested,
  onCancelRequested,
}: BookingRowProps) {
  const { t } = useLocale();
  const { user } = useAuth();
  const { showSuccessToast, showErrorToast } = useToast();
  const isCancelled = booking.status === "CANCELLED";

  const participantsState = useAsyncData(
    () => bookingParticipantsApi.listByBooking(booking.id),
    [booking.id],
  );

  const { run: joinBooking, isLoading: isJoining } = useAsyncAction(() =>
    bookingParticipantsApi.join(booking.id),
  );
  const { run: leaveBooking, isLoading: isLeaving } = useAsyncAction(() =>
    bookingParticipantsApi.leave(booking.id),
  );

  const participants = (participantsState.data ?? []).filter(hasParticipantUser);
  const isParticipant = participants.some(
    (participant) => participant.userId === user?.id,
  );
  const participantNames = participants.map((participant) =>
    participant.userId === user?.id
      ? `${participant.user.name} ${t("bookingYouSuffix")}`
      : participant.user.name,
  );

  async function handleJoin() {
    try {
      await joinBooking();
      showSuccessToast(t("joinedBookingSuccess"));
      participantsState.refetch();
    } catch (error) {
      showErrorToast(
        resolveErrorMessage(error, t, { 409: "bookingAlreadyJoinedError" }),
      );
    }
  }

  async function handleLeave() {
    try {
      await leaveBooking();
      showSuccessToast(t("leftBookingSuccess"));
      participantsState.refetch();
    } catch (error) {
      showErrorToast(resolveErrorMessage(error, t, { 404: "bookingNotJoinedError" }));
    }
  }

  return (
    <BookingListItem
      booking={booking}
      roomName={roomName}
      participantNames={participantNames}
      actions={
        <BookingActions
          isCancelled={isCancelled}
          isParticipant={isParticipant}
          onJoin={handleJoin}
          onLeave={handleLeave}
          isJoinLeavePending={isJoining || isLeaving}
          canManage={canManage}
          onEdit={onEditRequested ? () => onEditRequested(booking) : undefined}
          onCancel={onCancelRequested ? () => onCancelRequested(booking) : undefined}
        />
      }
    />
  );
}
