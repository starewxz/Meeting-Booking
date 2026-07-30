import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useLocale } from "@/app/providers";

export interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDangerous?: boolean;
  isConfirmLoading?: boolean;
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
  isDangerous = false,
  isConfirmLoading = false,
}: ConfirmationDialogProps) {
  const { t } = useLocale();

  return (
    <Modal
      isOpen={isOpen}
      onClose={isConfirmLoading ? () => undefined : onClose}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isConfirmLoading}>
            {cancelLabel ?? t("commonCancel")}
          </Button>
          <Button
            variant={isDangerous ? "danger" : "primary"}
            onClick={onConfirm}
            isLoading={isConfirmLoading}
          >
            {confirmLabel ?? t("commonConfirm")}
          </Button>
        </>
      }
    />
  );
}
