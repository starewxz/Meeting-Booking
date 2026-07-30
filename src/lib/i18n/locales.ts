export type Locale = "en" | "uk";

export interface LocaleOption {
  locale: Locale;
  label: string;
}

export const localeOptions: LocaleOption[] = [
  { locale: "en", label: "English" },
  { locale: "uk", label: "Українська" },
];
