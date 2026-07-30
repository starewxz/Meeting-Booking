import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { useLocale, useToast } from "@/app/providers";
import { useAsyncAction } from "@/hooks";
import { membersApi, resolveErrorMessage } from "@/lib/api";
import type { AddMemberFormValues } from "../types";

export interface AddMemberModalProps {
  roomId: string;
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
}

const initialFormValues: AddMemberFormValues = { email: "", role: "USER" };

export function AddMemberModal({ roomId, isOpen, onClose, onAdded }: AddMemberModalProps) {
  const { t } = useLocale();
  const { showSuccessToast, showErrorToast } = useToast();
  const [formValues, setFormValues] =
    useState<AddMemberFormValues>(initialFormValues);

  const roleOptions = [
    { value: "USER", label: t("memberRoleMember") },
    { value: "ADMIN", label: t("memberRoleAdmin") },
  ];

  const { run: addMember, isLoading } = useAsyncAction(() =>
    membersApi.add(roomId, formValues),
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await addMember();
      showSuccessToast(t("memberAddedSuccess"));
      setFormValues(initialFormValues);
      onAdded();
      onClose();
    } catch (error) {
      showErrorToast(
        resolveErrorMessage(error, t, {
          404: "memberNotFoundError",
          409: "memberAlreadyExistsError",
        }),
      );
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("addMemberModalTitle")}
      description={t("addMemberModalDescription")}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label={t("addMemberEmailLabel")}
          type="email"
          required
          value={formValues.email}
          onChange={(event) =>
            setFormValues((previous) => ({ ...previous, email: event.target.value }))
          }
        />
        <Select
          label={t("addMemberRoleLabel")}
          options={roleOptions}
          value={formValues.role}
          onChange={(event) =>
            setFormValues((previous) => ({
              ...previous,
              role: event.target.value as AddMemberFormValues["role"],
            }))
          }
        />
        <div className="mt-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            {t("commonCancel")}
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {t("addMemberSubmitButton")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
