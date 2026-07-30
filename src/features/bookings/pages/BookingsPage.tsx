import { useMemo, useState } from "react";
import { CalendarClock, DoorOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/feedback";
import { useAuth, useLocale, useToast } from "@/app/providers";
import { useAsyncAction } from "@/hooks";
import { bookingsApi, resolveErrorMessage } from "@/lib/api";
import type { Booking } from "@/types/booking";
import { DateNavigator } from "../components/DateNavigator";
import { BookingRow } from "../components/BookingRow";
import { BookingFormModal } from "../components/BookingFormModal";
import { useAccessibleRoomBookings } from "../hooks/useAccessibleRoomBookings";
import { getBookingsForDate } from "../utils";

export function BookingsPage() {
  const { t } = useLocale();
  const { user } = useAuth();
  const { showSuccessToast, showErrorToast } = useToast();
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [bookingToEdit, setBookingToEdit] = useState<Booking | null>(null);
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

  const {
    data: accessibleRoomBookings,
    isLoading,
    error,
    refetch,
  } = useAccessibleRoomBookings(user?.id ?? "");

  const { run: cancelBooking, isLoading: isCancellingBooking } = useAsyncAction(
    (bookingId: string) => bookingsApi.cancel(bookingId),
  );

  const rooms = useMemo(
    () => (accessibleRoomBookings ?? []).map((entry) => entry.room),
    [accessibleRoomBookings],
  );

  const roomNameByRoomId = useMemo(() => {
    const map = new Map<string, string>();
    for (const entry of accessibleRoomBookings ?? []) {
      map.set(entry.room.id, entry.room.name);
    }
    return map;
  }, [accessibleRoomBookings]);

  const isRoomAdminByRoomId = useMemo(() => {
    const map = new Map<string, boolean>();
    for (const entry of accessibleRoomBookings ?? []) {
      map.set(entry.room.id, entry.currentUserRole === "ADMIN");
    }
    return map;
  }, [accessibleRoomBookings]);

  const allBookings = useMemo(
    () => (accessibleRoomBookings ?? []).flatMap((entry) => entry.bookings),
    [accessibleRoomBookings],
  );

  const bookingsForSelectedDate = getBookingsForDate(allBookings, selectedDate);

  function handleSelectPreviousDay() {
    setSelectedDate((previous) => {
      const nextDate = new Date(previous);
      nextDate.setDate(nextDate.getDate() - 1);
      return nextDate;
    });
  }

  function handleSelectNextDay() {
    setSelectedDate((previous) => {
      const nextDate = new Date(previous);
      nextDate.setDate(nextDate.getDate() + 1);
      return nextDate;
    });
  }

  async function handleConfirmCancelBooking() {
    if (!bookingToCancel) return;

    try {
      await cancelBooking(bookingToCancel.id);
      showSuccessToast(t("bookingCancelledSuccess"));
      refetch();
      setBookingToCancel(null);
    } catch (cancelError) {
      showErrorToast(
        resolveErrorMessage(cancelError, t, { 409: "bookingCancelledConflictError" }),
      );
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            {t("bookingsPageTitle")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("bookingsPageDescription")}
          </p>
        </div>
        {rooms.length > 0 && (
          <Button
            leftIcon={<Plus className="size-4" />}
            onClick={() => setIsCreateModalOpen(true)}
          >
            {t("bookingsNewButton")}
          </Button>
        )}
      </div>

      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState description={resolveErrorMessage(error, t)} onRetry={refetch} />
      ) : rooms.length === 0 ? (
        <EmptyState
          icon={DoorOpen}
          title={t("bookingsNoRoomsTitle")}
          description={t("bookingsNoRoomsDescription")}
        />
      ) : (
        <div className="flex flex-col gap-6 rounded-card border border-border bg-surface p-5">
          <DateNavigator
            selectedDate={selectedDate}
            onSelectPreviousDay={handleSelectPreviousDay}
            onSelectNextDay={handleSelectNextDay}
            onSelectToday={() => setSelectedDate(new Date())}
          />

          {bookingsForSelectedDate.length > 0 ? (
            <ul className="divide-y divide-border">
              {bookingsForSelectedDate.map((booking) => (
                <BookingRow
                  key={booking.id}
                  booking={booking}
                  roomName={roomNameByRoomId.get(booking.roomId)}
                  canManage={isRoomAdminByRoomId.get(booking.roomId) ?? false}
                  onEditRequested={setBookingToEdit}
                  onCancelRequested={setBookingToCancel}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={CalendarClock}
              title={t("bookingsEmptyTitle")}
              description={t("bookingsEmptyDescription")}
            />
          )}
        </div>
      )}

      <BookingFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSaved={refetch}
        rooms={rooms}
      />

      {bookingToEdit && (
        <BookingFormModal
          isOpen={Boolean(bookingToEdit)}
          onClose={() => setBookingToEdit(null)}
          onSaved={refetch}
          rooms={rooms}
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
