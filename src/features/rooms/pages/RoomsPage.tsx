import { useMemo, useState } from "react";
import { DoorOpen, Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState, ErrorState, LoadingState } from "@/components/feedback";
import { useLocale, useSearch } from "@/app/providers";
import { resolveErrorMessage } from "@/lib/api";
import { RoomGrid } from "../components/RoomGrid";
import { RoomFormModal } from "../components/RoomFormModal";
import { useRoomsWithAvailability } from "../hooks/useRoomsWithAvailability";

export function RoomsPage() {
  const { t } = useLocale();
  const { searchQuery } = useSearch();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: rooms, isLoading, error, refetch } = useRoomsWithAvailability();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRooms = useMemo(() => {
    if (!rooms) return [];
    if (!normalizedQuery) return rooms;
    return rooms.filter((roomData) =>
      roomData.room.name.toLowerCase().includes(normalizedQuery),
    );
  }, [rooms, normalizedQuery]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            {t("roomsPageTitle")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("roomsPageDescription")}
          </p>
        </div>
        <Button
          leftIcon={<Plus className="size-4" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          {t("roomsCreateButton")}
        </Button>
      </div>

      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState description={resolveErrorMessage(error, t)} onRetry={refetch} />
      ) : filteredRooms.length > 0 ? (
        <RoomGrid rooms={filteredRooms} />
      ) : rooms && rooms.length > 0 ? (
        <EmptyState
          icon={SearchX}
          title={t("roomsSearchEmptyTitle")}
          description={t("roomsSearchEmptyDescription")}
        />
      ) : (
        <EmptyState
          icon={DoorOpen}
          title={t("roomsEmptyTitle")}
          description={t("roomsEmptyDescription")}
          action={
            <Button onClick={() => setIsCreateModalOpen(true)}>
              {t("roomsCreateButton")}
            </Button>
          }
        />
      )}

      <RoomFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSaved={refetch}
      />
    </div>
  );
}
