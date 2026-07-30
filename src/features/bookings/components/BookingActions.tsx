import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/app/providers";

export interface BookingActionsProps {
  isCancelled: boolean;
  isParticipant: boolean;
  onJoin: () => void;
  onLeave: () => void;
  isJoinLeavePending: boolean;
  canManage: boolean;
  onEdit?: () => void;
  onCancel?: () => void;
}

export function BookingActions({
  isCancelled,
  isParticipant,
  onJoin,
  onLeave,
  isJoinLeavePending,
  canManage,
  onEdit,
  onCancel,
}: BookingActionsProps) {
  const { t } = useLocale();

  if (isCancelled) return null;

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        isLoading={isJoinLeavePending}
        onClick={isParticipant ? onLeave : onJoin}
      >
        {isParticipant ? t("bookingLeaveButton") : t("bookingJoinButton")}
      </Button>
      {canManage && onEdit && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onEdit}
          aria-label={t("commonEdit")}
        >
          <Pencil className="size-4" aria-hidden="true" />
        </Button>
      )}
      {canManage && onCancel && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onCancel}
          aria-label={t("bookingCancelConfirmButton")}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      )}
    </>
  );
}
