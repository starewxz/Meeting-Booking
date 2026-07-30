import { Modal } from "@/components/ui/Modal";
import { useLocale } from "@/app/providers";
import type { Room } from "@/types/room";
import { RoomFormFields } from "./RoomFormFields";

export interface RoomFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (room: Room) => void;
  roomToEdit?: Room;
}

export function RoomFormModal({
  isOpen,
  onClose,
  onSaved,
  roomToEdit,
}: RoomFormModalProps) {
  const { t } = useLocale();
  const isEditMode = Boolean(roomToEdit);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t(isEditMode ? "editRoomModalTitle" : "createRoomModalTitle")}
      description={t(
        isEditMode ? "editRoomModalDescription" : "createRoomModalDescription",
      )}
    >
      {isOpen && (
        <RoomFormFields
          key={roomToEdit?.id ?? "create"}
          roomToEdit={roomToEdit}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Modal>
  );
}
