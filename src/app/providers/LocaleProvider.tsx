import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { en, uk } from "@/lib/i18n/translations";
import type { TranslationKey } from "@/lib/i18n/translations";
import type { Locale } from "@/lib/i18n/locales";
import { LocaleContext } from "./LocaleContext";

const LOCALE_STORAGE_KEY = "meet-booking-locale";

const translationsByLocale: Record<Locale, Record<TranslationKey, string>> = {
  en,
  uk,
};

function getInitialLocale(): Locale {
  const storedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (storedLocale === "en" || storedLocale === "uk") return storedLocale;
  return navigator.language.toLowerCase().startsWith("uk") ? "uk" : "en";
}

export interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => setLocaleState(nextLocale), []);

  const t = useCallback(
    (key: TranslationKey) => translationsByLocale[locale][key],
    [locale],
  );

  const contextValue = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return (
    <LocaleContext.Provider value={contextValue}>{children}</LocaleContext.Provider>
  );
}
