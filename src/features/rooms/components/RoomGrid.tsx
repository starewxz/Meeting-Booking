import { RoomCard } from "./RoomCard";
import type { RoomCardData } from "../types";

export interface RoomGridProps {
  rooms: RoomCardData[];
}

export function RoomGrid({ rooms }: RoomGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {rooms.map((roomData) => (
        <RoomCard key={roomData.room.id} {...roomData} />
      ))}
    </div>
  );
}
