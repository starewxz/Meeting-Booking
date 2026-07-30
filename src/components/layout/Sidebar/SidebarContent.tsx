import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { navigationItems } from "@/constants/navigation";
import { useAuth, useLocale } from "@/app/providers";
import { cn } from "@/lib/utils/cn";

export interface SidebarContentProps {
  onNavigate?: () => void;
}

/**
 * Shared nav + account markup rendered by both the desktop Sidebar and the
 * MobileNavigation drawer, so the two stay visually identical by construction.
 */
export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const { t } = useLocale();
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <>
      <div className="flex h-16 shrink-0 items-center gap-2 px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-contrast">
          M
        </div>
        <span className="text-base font-semibold text-text-primary">
          MeetSpace
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent-subtle text-accent"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
              )
            }
          >
            <item.icon className="size-5" aria-hidden="true" />
            {t(item.translationKey)}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              {user.name}
            </p>
            <p className="truncate text-xs text-text-secondary">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label={t("navLogOut")}
            className="ml-auto shrink-0 rounded-md p-1.5 text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
