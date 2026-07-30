import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { EmptyState, LoadingState } from "@/components/feedback";
import { useLocale, useToast } from "@/app/providers";
import { useAsyncAction } from "@/hooks";
import { membersApi, resolveErrorMessage } from "@/lib/api";
import type { RoomMember, RoomMemberRole } from "@/types/member";
import { MemberListItem } from "./MemberListItem";
import { AddMemberModal } from "./AddMemberModal";
import { hasUser } from "../utils";
import type { RoomMemberWithUser } from "../types";

export interface RoomMemberListProps {
  roomId: string;
  members: RoomMember[];
  isLoading: boolean;
  canManage: boolean;
  onMembersChanged: () => void;
}

export function RoomMemberList({
  roomId,
  members,
  isLoading,
  canManage,
  onMembersChanged,
}: RoomMemberListProps) {
  const { t } = useLocale();
  const { showSuccessToast, showErrorToast } = useToast();
  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const [memberPendingRemoval, setMemberPendingRemoval] =
    useState<RoomMemberWithUser | null>(null);

  const { run: updateRole } = useAsyncAction((userId: string, role: RoomMemberRole) =>
    membersApi.updateRole(roomId, userId, role),
  );
  const { run: removeMember, isLoading: isRemoving } = useAsyncAction((userId: string) =>
    membersApi.remove(roomId, userId),
  );

  async function handleChangeRole(userId: string, role: RoomMemberRole) {
    setPendingUserId(userId);
    try {
      await updateRole(userId, role);
      showSuccessToast(t("memberRoleUpdatedSuccess"));
      onMembersChanged();
    } catch (error) {
      showErrorToast(resolveErrorMessage(error, t, { 409: "lastRoomAdminError" }));
    } finally {
      setPendingUserId(null);
    }
  }

  async function handleConfirmRemove() {
    if (!memberPendingRemoval) return;

    try {
      await removeMember(memberPendingRemoval.userId);
      showSuccessToast(t("memberRemovedSuccess"));
      onMembersChanged();
      setMemberPendingRemoval(null);
    } catch (error) {
      showErrorToast(resolveErrorMessage(error, t, { 409: "lastRoomAdminError" }));
    }
  }

  const membersWithUser = members.filter(hasUser);

  return (
    <section className="flex flex-col rounded-card border border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-text-primary">
          {t("membersTitle")}
        </h2>
        {canManage && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<UserPlus className="size-4" />}
            onClick={() => setIsAddMemberModalOpen(true)}
          >
            {t("membersAddButton")}
          </Button>
        )}
      </div>

      {isLoading ? (
        <LoadingState />
      ) : membersWithUser.length > 0 ? (
        <ul className="mt-2 divide-y divide-border">
          {membersWithUser.map((member) => (
            <MemberListItem
              key={member.id}
              member={member}
              canManage={canManage}
              isPending={pendingUserId === member.userId}
              onChangeRole={(role) => handleChangeRole(member.userId, role)}
              onRemove={() => setMemberPendingRemoval(member)}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={Users}
            title={t("membersEmptyTitle")}
            description={t("membersEmptyDescription")}
          />
        </div>
      )}

      {canManage && (
        <AddMemberModal
          roomId={roomId}
          isOpen={isAddMemberModalOpen}
          onClose={() => setIsAddMemberModalOpen(false)}
          onAdded={onMembersChanged}
        />
      )}

      <ConfirmationDialog
        isOpen={memberPendingRemoval !== null}
        onClose={() => setMemberPendingRemoval(null)}
        onConfirm={handleConfirmRemove}
        title={t("memberRemoveConfirmTitle")}
        description={t("memberRemoveConfirmDescription").replace(
          "{name}",
          memberPendingRemoval?.user.name ?? "",
        )}
        confirmLabel={t("memberRemoveConfirmButton")}
        isDangerous
        isConfirmLoading={isRemoving}
      />
    </section>
  );
}
