import { Menu, Search } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useAuth, useLocale, useSearch } from "@/app/providers";

export interface HeaderProps {
  onOpenMobileNavigation: () => void;
}

export function Header({ onOpenMobileNavigation }: HeaderProps) {
  const { t } = useLocale();
  const { user, logout } = useAuth();
  const { searchQuery, setSearchQuery } = useSearch();

  if (!user) return null;

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onOpenMobileNavigation}
        aria-label={t("navOpenMenu")}
        className="rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-tertiary"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder={t("navSearchPlaceholder")}
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        <LanguageSwitcher />
        <ThemeToggle />
        <Dropdown
          align="right"
          trigger={<Avatar name={user.name} size="sm" />}
          items={[
            { label: t("navViewProfile"), onSelect: () => undefined },
            { label: t("navLogOut"), onSelect: logout, isDestructive: true },
          ]}
        />
      </div>
    </header>
  );
}
