import { Modal } from "@/components/ui/Modal";
import { useLocale } from "@/app/providers";
import type { Room } from "@/types/room";
import type { Booking } from "@/types/booking";
import { BookingFormFields } from "./BookingFormFields";

export interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  rooms: Room[];
  defaultRoomId?: string;
  bookingToEdit?: Booking;
}

export function BookingFormModal({
  isOpen,
  onClose,
  onSaved,
  rooms,
  defaultRoomId,
  bookingToEdit,
}: BookingFormModalProps) {
  const { t } = useLocale();
  const isEditMode = Boolean(bookingToEdit);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t(isEditMode ? "editBookingModalTitle" : "createBookingModalTitle")}
      description={t(
        isEditMode ? "editBookingModalDescription" : "createBookingModalDescription",
      )}
    >
      {isOpen && (
        <BookingFormFields
          key={bookingToEdit?.id ?? "create"}
          rooms={rooms}
          defaultRoomId={defaultRoomId}
          bookingToEdit={bookingToEdit}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Modal>
  );
}
