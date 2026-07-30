import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { SidebarContent } from "@/components/layout/Sidebar/SidebarContent";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLocale } from "@/app/providers";

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { t } = useLocale();

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative flex w-72 flex-col bg-surface">
        <div className="absolute right-3 top-3 flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("navCloseMenu")}
            className="flex size-9 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <SidebarContent onNavigate={onClose} />
      </div>
    </div>,
    document.body,
  );
}
