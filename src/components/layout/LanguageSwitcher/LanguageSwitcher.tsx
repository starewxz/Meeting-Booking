import { Globe } from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";
import { useLocale } from "@/app/providers";
import { localeOptions } from "@/lib/i18n/locales";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const currentOption = localeOptions.find((option) => option.locale === locale);

  return (
    <Dropdown
      align="right"
      trigger={
        <span
          aria-label={t("navLanguage")}
          className="flex h-9 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          <Globe className="size-4" aria-hidden="true" />
          {currentOption?.locale.toUpperCase()}
        </span>
      }
      items={localeOptions.map((option) => ({
        label: option.label,
        onSelect: () => setLocale(option.locale),
      }))}
    />
  );
}
