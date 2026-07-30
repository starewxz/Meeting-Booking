import { MoreVertical } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { useLocale } from "@/app/providers";
import { MemberRoleBadge } from "./MemberRoleBadge";
import type { RoomMemberRole } from "@/types/member";
import type { RoomMemberWithUser } from "../types";

export interface MemberListItemProps {
  member: RoomMemberWithUser;
  canManage: boolean;
  isPending: boolean;
  onChangeRole: (role: RoomMemberRole) => void;
  onRemove: () => void;
}

export function MemberListItem({
  member,
  canManage,
  isPending,
  onChangeRole,
  onRemove,
}: MemberListItemProps) {
  const { t } = useLocale();
  const nextRole: RoomMemberRole = member.role === "ADMIN" ? "USER" : "ADMIN";

  return (
    <li className="flex items-center gap-3 py-3">
      <Avatar name={member.user.name} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text-primary">
          {member.user.name}
        </p>
        <p className="truncate text-xs text-text-secondary">{member.user.email}</p>
      </div>
      <MemberRoleBadge role={member.role} />
      {canManage && (
        <Dropdown
          align="right"
          disabled={isPending}
          trigger={
            <span
              aria-label={t("memberActionsLabel")}
              className="flex size-8 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </span>
          }
          items={[
            {
              label: member.role === "ADMIN" ? t("memberMakeMember") : t("memberMakeAdmin"),
              onSelect: () => onChangeRole(nextRole),
            },
            {
              label: t("memberRemove"),
              onSelect: onRemove,
              isDestructive: true,
            },
          ]}
        />
      )}
    </li>
  );
}
