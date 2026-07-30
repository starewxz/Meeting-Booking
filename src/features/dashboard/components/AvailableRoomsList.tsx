import { DoorOpen } from "lucide-react";
import { EmptyState } from "@/components/feedback";
import { RoomCard } from "@/features/rooms";
import { useLocale } from "@/app/providers";
import type { RoomCardData } from "@/features/rooms";

export interface AvailableRoomsListProps {
  rooms: RoomCardData[];
}

export function AvailableRoomsList({ rooms }: AvailableRoomsListProps) {
  const { t } = useLocale();

  if (rooms.length === 0) {
    return (
      <EmptyState
        icon={DoorOpen}
        title={t("dashboardAvailableRoomsEmptyTitle")}
        description={t("dashboardAvailableRoomsEmptyDescription")}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {rooms.map((roomData) => (
        <RoomCard key={roomData.room.id} {...roomData} />
      ))}
    </div>
  );
}
