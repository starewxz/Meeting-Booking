import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarClock, CalendarPlus, Lock, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/feedback";
import { useAuth, useLocale, useToast } from "@/app/providers";
import { useAsyncAction, useAsyncData } from "@/hooks";
import {
  bookingsApi,
  getApiErrorInfo,
  membersApi,
  resolveErrorMessage,
  roomsApi,
} from "@/lib/api";
import { BookingFormModal, BookingRow } from "@/features/bookings";
import { RoomMemberList } from "@/features/members";
import type { Booking } from "@/types/booking";
import { RoomStatusBadge } from "../components/RoomStatusBadge";
import { RoomFormModal } from "../components/RoomFormModal";
import { getRoomAvailabilityStatus, getUpcomingBookingsForRoom } from "../utils";

export function RoomDetailsPage() {
  const { t } = useLocale();
  const { user } = useAuth();
  const { showSuccessToast, showErrorToast } = useToast();
  const navigate = useNavigate();
  const roomId = useParams<{ roomId: string }>().roomId ?? "";

  const [isEditRoomModalOpen, setIsEditRoomModalOpen] = useState(false);
  const [isDeleteRoomConfirmOpen, setIsDeleteRoomConfirmOpen] = useState(false);
  const [isCreateBookingModalOpen, setIsCreateBookingModalOpen] = useState(false);
  const [bookingToEdit, setBookingToEdit] = useState<Booking | null>(null);
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

  const roomState = useAsyncData(() => roomsApi.getById(roomId), [roomId]);
  const membersState = useAsyncData(() => membersApi.listByRoom(roomId), [roomId]);
  const bookingsState = useAsyncData(() => bookingsApi.listByRoom(roomId), [roomId]);

  const { run: deleteRoom, isLoading: isDeletingRoom } = useAsyncAction(() =>
    roomsApi.remove(roomId),
  );
  const { run: cancelBooking, isLoading: isCancellingBooking } = useAsyncAction(
    (bookingId: string) => bookingsApi.cancel(bookingId),
  );

  if (roomState.isLoading) {
    return <LoadingState />;
  }

  if (roomState.error || !roomState.data) {
    const { status } = getApiErrorInfo(roomState.error);
    return status === 404 ? (
      <ErrorState
        title={t("roomDetailsNotFoundTitle")}
        description={t("roomDetailsNotFoundDescription")}
      />
    ) : (
      <ErrorState
        description={resolveErrorMessage(roomState.error, t)}
        onRetry={roomState.refetch}
      />
    );
  }

  const room = roomState.data;
  const members = membersState.data ?? [];
  const bookings = bookingsState.data ?? [];
  const currentUserMembership = members.find((member) => member.userId === user?.id);
  const isCurrentUserAdmin = currentUserMembership?.role === "ADMIN";
  const isForbiddenToViewRoom = getApiErrorInfo(membersState.error).status === 403;

  const status =
    !bookingsState.isLoading && !bookingsState.error
      ? getRoomAvailabilityStatus(room.id, bookings)
      : undefined;
  const upcomingBookings = getUpcomingBookingsForRoom(room.id, bookings);

  async function handleDeleteRoom() {
    try {
      await deleteRoom();
      showSuccessToast(t("roomDeletedSuccess"));
      navigate("/rooms");
    } catch (error) {
      showErrorToast(resolveErrorMessage(error, t));
      setIsDeleteRoomConfirmOpen(false);
    }
  }

  async function handleConfirmCancelBooking() {
    if (!bookingToCancel) return;

    try {
      await cancelBooking(bookingToCancel.id);
      showSuccessToast(t("bookingCancelledSuccess"));
      bookingsState.refetch();
      setBookingToCancel(null);
    } catch (error) {
      showErrorToast(
        resolveErrorMessage(error, t, { 409: "bookingCancelledConflictError" }),
      );
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/rooms"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t("roomDetailsBackToRooms")}
      </Link>

      <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold text-text-primary">{room.name}</h1>
            {status && <RoomStatusBadge status={status} />}
          </div>
          {room.description && (
            <p className="mt-2 max-w-2xl text-sm text-text-secondary">
              {room.description}
            </p>
          )}
        </div>
        {isCurrentUserAdmin && (
          <div className="flex shrink-0 gap-2">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Pencil className="size-4" />}
              onClick={() => setIsEditRoomModalOpen(true)}
            >
              {t("commonEdit")}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Trash2 className="size-4" />}
              onClick={() => setIsDeleteRoomConfirmOpen(true)}
            >
              {t("commonDelete")}
            </Button>
          </div>
        )}
      </div>

      {isForbiddenToViewRoom ? (
        <EmptyState
          icon={Lock}
          title={t("roomNotMemberNoticeTitle")}
          description={t("roomNotMemberNoticeDescription")}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="flex flex-col rounded-card border border-border bg-surface p-5 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-text-primary">
                {t("roomDetailsUpcomingBookingsTitle")}
              </h2>
              {isCurrentUserAdmin && (
                <Button
                  size="sm"
                  leftIcon={<CalendarPlus className="size-4" />}
                  onClick={() => setIsCreateBookingModalOpen(true)}
                >
                  {t("roomDetailsBookRoomButton")}
                </Button>
              )}
            </div>

            {bookingsState.isLoading ? (
              <LoadingState />
            ) : bookingsState.error ? (
              <ErrorState
                description={resolveErrorMessage(bookingsState.error, t)}
                onRetry={bookingsState.refetch}
              />
            ) : upcomingBookings.length > 0 ? (
              <ul className="mt-2 divide-y divide-border">
                {upcomingBookings.map((booking) => (
                  <BookingRow
                    key={booking.id}
                    booking={booking}
                    canManage={isCurrentUserAdmin}
                    onEditRequested={setBookingToEdit}
                    onCancelRequested={setBookingToCancel}
                  />
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <EmptyState
                  icon={CalendarClock}
                  title={t("roomDetailsNoUpcomingBookingsTitle")}
                  description={t("roomDetailsNoUpcomingBookingsDescription")}
                />
              </div>
            )}
          </section>

          <RoomMemberList
            roomId={room.id}
            members={members}
            isLoading={membersState.isLoading}
            canManage={isCurrentUserAdmin}
            onMembersChanged={membersState.refetch}
          />
        </div>
      )}

      <RoomFormModal
        isOpen={isEditRoomModalOpen}
        onClose={() => setIsEditRoomModalOpen(false)}
        onSaved={() => roomState.refetch()}
        roomToEdit={room}
      />

      <ConfirmationDialog
        isOpen={isDeleteRoomConfirmOpen}
        onClose={() => setIsDeleteRoomConfirmOpen(false)}
        onConfirm={handleDeleteRoom}
        title={t("roomDeleteConfirmTitle")}
        description={t("roomDeleteConfirmDescription").replace("{name}", room.name)}
        confirmLabel={t("roomDeleteConfirmButton")}
        isDangerous
        isConfirmLoading={isDeletingRoom}
      />

      {isCurrentUserAdmin && (
        <BookingFormModal
          isOpen={isCreateBookingModalOpen}
          onClose={() => setIsCreateBookingModalOpen(false)}
          onSaved={bookingsState.refetch}
          rooms={[room]}
          defaultRoomId={room.id}
        />
      )}

      {bookingToEdit && (
        <BookingFormModal
          isOpen={Boolean(bookingToEdit)}
          onClose={() => setBookingToEdit(null)}
          onSaved={bookingsState.refetch}
          rooms={[room]}
          bookingToEdit={bookingToEdit}
        />
      )}

      <ConfirmationDialog
        isOpen={bookingToCancel !== null}
        onClose={() => setBookingToCancel(null)}
        onConfirm={handleConfirmCancelBooking}
        title={t("bookingCancelConfirmTitle")}
        description={
          bookingToCancel
            ? t("bookingCancelConfirmDescription").replace(
                "{name}",
                bookingToCancel.title,
              )
            : ""
        }
        confirmLabel={t("bookingCancelConfirmButton")}
        isDangerous
        isConfirmLoading={isCancellingBooking}
      />
    </div>
  );
}
