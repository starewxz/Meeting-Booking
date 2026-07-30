import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { useLocale, useToast } from "@/app/providers";
import { useAsyncAction } from "@/hooks";
import { bookingsApi, resolveErrorMessage } from "@/lib/api";
import {
  localDateTimeToIso,
  toLocalDateInputValue,
  toLocalTimeInputValue,
} from "@/lib/utils/formatDateTime";
import type { Room } from "@/types/room";
import type { Booking } from "@/types/booking";
import type { BookingFormValues } from "../types";

export interface BookingFormFieldsProps {
  rooms: Room[];
  defaultRoomId?: string;
  bookingToEdit?: Booking;
  onClose: () => void;
  onSaved: () => void;
}

function getInitialFormValues(
  rooms: Room[],
  defaultRoomId: string | undefined,
  bookingToEdit: Booking | undefined,
): BookingFormValues {
  if (bookingToEdit) {
    return {
      roomId: bookingToEdit.roomId,
      title: bookingToEdit.title,
      description: bookingToEdit.description ?? "",
      date: toLocalDateInputValue(bookingToEdit.startAt),
      startTime: toLocalTimeInputValue(bookingToEdit.startAt),
      endTime: toLocalTimeInputValue(bookingToEdit.endAt),
    };
  }

  return {
    roomId: defaultRoomId ?? rooms[0]?.id ?? "",
    title: "",
    description: "",
    date: toLocalDateInputValue(new Date().toISOString()),
    startTime: "09:00",
    endTime: "10:00",
  };
}

/**
 * Mounted fresh each time the modal opens (see the `key` in
 * BookingFormModal), so its initial form values are always in sync with
 * `bookingToEdit` without needing an effect to reset state on prop changes.
 */
export function BookingFormFields({
  rooms,
  defaultRoomId,
  bookingToEdit,
  onClose,
  onSaved,
}: BookingFormFieldsProps) {
  const { t } = useLocale();
  const { showSuccessToast, showErrorToast } = useToast();
  const isEditMode = Boolean(bookingToEdit);

  const [formValues, setFormValues] = useState<BookingFormValues>(() =>
    getInitialFormValues(rooms, defaultRoomId, bookingToEdit),
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const roomOptions = rooms.map((room) => ({ value: room.id, label: room.name }));

  const { run: saveBooking, isLoading } = useAsyncAction(async () => {
    const startAt = localDateTimeToIso(formValues.date, formValues.startTime);
    const endAt = localDateTimeToIso(formValues.date, formValues.endTime);

    if (bookingToEdit) {
      return bookingsApi.update(bookingToEdit.id, {
        title: formValues.title,
        description: formValues.description,
        startAt,
        endAt,
      });
    }

    return bookingsApi.create({
      roomId: formValues.roomId,
      title: formValues.title,
      description: formValues.description,
      startAt,
      endAt,
    });
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);

    if (formValues.startTime >= formValues.endTime) {
      setValidationError(t("bookingTimeRangeError"));
      return;
    }

    try {
      await saveBooking();
      showSuccessToast(t(isEditMode ? "bookingUpdatedSuccess" : "bookingCreatedSuccess"));
      onSaved();
      onClose();
    } catch (error) {
      showErrorToast(
        resolveErrorMessage(error, t, {
          409: "bookingConflictError",
          400: "bookingTimeRangeError",
        }),
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {!isEditMode && (
        <Select
          label={t("createBookingRoomLabel")}
          options={roomOptions}
          value={formValues.roomId}
          onChange={(event) =>
            setFormValues((previous) => ({ ...previous, roomId: event.target.value }))
          }
        />
      )}
      <Input
        label={t("createBookingTitleLabel")}
        required
        minLength={2}
        maxLength={255}
        value={formValues.title}
        onChange={(event) =>
          setFormValues((previous) => ({ ...previous, title: event.target.value }))
        }
      />
      <Textarea
        label={t("createBookingDescriptionLabel")}
        maxLength={2000}
        value={formValues.description}
        onChange={(event) =>
          setFormValues((previous) => ({
            ...previous,
            description: event.target.value,
          }))
        }
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          label={t("createBookingDateLabel")}
          type="date"
          required
          value={formValues.date}
          onChange={(event) =>
            setFormValues((previous) => ({ ...previous, date: event.target.value }))
          }
        />
        <Input
          label={t("createBookingStartTimeLabel")}
          type="time"
          required
          value={formValues.startTime}
          onChange={(event) =>
            setFormValues((previous) => ({
              ...previous,
              startTime: event.target.value,
            }))
          }
        />
        <Input
          label={t("createBookingEndTimeLabel")}
          type="time"
          required
          value={formValues.endTime}
          onChange={(event) =>
            setFormValues((previous) => ({ ...previous, endTime: event.target.value }))
          }
        />
      </div>
      {validationError && <p className="text-sm text-danger">{validationError}</p>}
      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>
          {t("commonCancel")}
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {t(isEditMode ? "commonSaveChanges" : "createBookingSubmitButton")}
        </Button>
      </div>
    </form>
  );
}
