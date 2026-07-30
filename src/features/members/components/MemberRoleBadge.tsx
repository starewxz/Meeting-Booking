import { Badge } from "@/components/ui/Badge";
import { useLocale } from "@/app/providers";
import type { RoomMemberRole } from "@/types/member";

export interface MemberRoleBadgeProps {
  role: RoomMemberRole;
}

export function MemberRoleBadge({ role }: MemberRoleBadgeProps) {
  const { t } = useLocale();

  return (
    <Badge variant={role === "ADMIN" ? "accent" : "neutral"}>
      {role === "ADMIN" ? t("memberRoleAdmin") : t("memberRoleMember")}
    </Badge>
  );
}
