import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useLocale, useToast } from "@/app/providers";
import { useAsyncAction } from "@/hooks";
import { resolveErrorMessage, roomsApi } from "@/lib/api";
import type { Room } from "@/types/room";
import type { RoomFormValues } from "../types";

export interface RoomFormFieldsProps {
  roomToEdit?: Room;
  onClose: () => void;
  onSaved: (room: Room) => void;
}

function getInitialFormValues(roomToEdit: Room | undefined): RoomFormValues {
  return {
    name: roomToEdit?.name ?? "",
    description: roomToEdit?.description ?? "",
  };
}

/**
 * Mounted fresh each time the modal opens (see the `key` in RoomFormModal),
 * so its initial form values are always in sync with `roomToEdit` without
 * needing an effect to reset state on prop changes.
 */
export function RoomFormFields({ roomToEdit, onClose, onSaved }: RoomFormFieldsProps) {
  const { t } = useLocale();
  const { showSuccessToast, showErrorToast } = useToast();
  const isEditMode = Boolean(roomToEdit);

  const [formValues, setFormValues] = useState<RoomFormValues>(() =>
    getInitialFormValues(roomToEdit),
  );

  const { run: saveRoom, isLoading } = useAsyncAction(async () => {
    const input = { name: formValues.name, description: formValues.description };
    return roomToEdit ? roomsApi.update(roomToEdit.id, input) : roomsApi.create(input);
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const room = await saveRoom();
      showSuccessToast(t(isEditMode ? "roomUpdatedSuccess" : "roomCreatedSuccess"));
      onSaved(room);
      onClose();
    } catch (error) {
      showErrorToast(resolveErrorMessage(error, t));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label={t("createRoomNameLabel")}
        required
        minLength={2}
        maxLength={255}
        value={formValues.name}
        onChange={(event) =>
          setFormValues((previous) => ({ ...previous, name: event.target.value }))
        }
      />
      <Textarea
        label={t("createRoomDescriptionLabel")}
        maxLength={2000}
        value={formValues.description}
        onChange={(event) =>
          setFormValues((previous) => ({
            ...previous,
            description: event.target.value,
          }))
        }
      />
      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>
          {t("commonCancel")}
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {t(isEditMode ? "commonSaveChanges" : "roomsCreateButton")}
        </Button>
      </div>
    </form>
  );
}
