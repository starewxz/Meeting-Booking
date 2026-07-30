import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarPlus, DoorOpen } from "lucide-react";
import { ErrorState, LoadingState } from "@/components/feedback";
import { useAuth, useLocale } from "@/app/providers";
import { resolveErrorMessage } from "@/lib/api";
import { WelcomeHeader } from "../components/WelcomeHeader";
import { QuickActionsPanel } from "../components/QuickActionsPanel";
import { TodaysScheduleList } from "../components/TodaysScheduleList";
import { AvailableRoomsList } from "../components/AvailableRoomsList";
import {
  RoomFormModal,
  getRoomAvailabilityStatus,
  getUpcomingBookingsForRoom,
} from "@/features/rooms";
import {
  BookingFormModal,
  getBookingsForDate,
  useAccessibleRoomBookings,
} from "@/features/bookings";

export function DashboardPage() {
  const { t } = useLocale();
  const { user } = useAuth();
  const [isCreateRoomModalOpen, setIsCreateRoomModalOpen] = useState(false);
  const [isCreateBookingModalOpen, setIsCreateBookingModalOpen] = useState(false);

  const {
    data: accessibleRoomBookings,
    isLoading,
    error,
    refetch,
  } = useAccessibleRoomBookings(user?.id ?? "");

  const rooms = useMemo(
    () => (accessibleRoomBookings ?? []).map((entry) => entry.room),
    [accessibleRoomBookings],
  );

  const todaysScheduleEntries = useMemo(
    () =>
      (accessibleRoomBookings ?? []).flatMap((entry) =>
        getBookingsForDate(entry.bookings, new Date()).map((booking) => ({
          booking,
          roomName: entry.room.name,
        })),
      ),
    [accessibleRoomBookings],
  );

  const availableRooms = useMemo(
    () =>
      (accessibleRoomBookings ?? [])
        .map((entry) => ({
          room: entry.room,
          status: getRoomAvailabilityStatus(entry.room.id, entry.bookings),
          nextBooking: getUpcomingBookingsForRoom(entry.room.id, entry.bookings)[0],
        }))
        .filter((roomData) => roomData.status === "available")
        .slice(0, 4),
    [accessibleRoomBookings],
  );

  const quickActions = [
    {
      label: t("dashboardQuickActionBookRoomLabel"),
      description: t("dashboardQuickActionBookRoomDescription"),
      icon: CalendarPlus,
      onSelect: () => setIsCreateBookingModalOpen(true),
    },
    {
      label: t("dashboardQuickActionAddRoomLabel"),
      description: t("dashboardQuickActionAddRoomDescription"),
      icon: DoorOpen,
      onSelect: () => setIsCreateRoomModalOpen(true),
    },
  ];

  if (!user) return null;

  return (
    <div className="flex flex-col gap-8">
      <WelcomeHeader currentUser={user} />

      <QuickActionsPanel actions={quickActions} />

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-text-primary">
          {t("dashboardTodaysScheduleTitle")}
        </h2>
        <div className="rounded-card border border-border bg-surface p-5">
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState description={resolveErrorMessage(error, t)} onRetry={refetch} />
          ) : (
            <TodaysScheduleList entries={todaysScheduleEntries} />
          )}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">
            {t("dashboardAvailableRoomsTitle")}
          </h2>
          <Link
            to="/rooms"
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            {t("commonViewAll")}
          </Link>
        </div>
        {!isLoading && !error && <AvailableRoomsList rooms={availableRooms} />}
      </section>

      <RoomFormModal
        isOpen={isCreateRoomModalOpen}
        onClose={() => setIsCreateRoomModalOpen(false)}
        onSaved={refetch}
      />
      <BookingFormModal
        isOpen={isCreateBookingModalOpen}
        onClose={() => setIsCreateBookingModalOpen(false)}
        onSaved={refetch}
        rooms={rooms}
      />
    </div>
  );
}
