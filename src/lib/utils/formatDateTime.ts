import type { Locale } from "@/lib/i18n/locales";

const intlTagByLocale: Record<Locale, string> = {
  en: "en-US",
  uk: "uk-UA",
};

export function formatTime(isoDateTime: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlTagByLocale[locale], {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(isoDateTime));
}

export function formatDate(isoDateTime: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlTagByLocale[locale], {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(isoDateTime));
}

export function formatFullDate(isoDateTime: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlTagByLocale[locale], {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(isoDateTime));
}

export function formatTimeRange(startAt: string, endAt: string, locale: Locale): string {
  return `${formatTime(startAt, locale)} – ${formatTime(endAt, locale)}`;
}

export function isSameDay(firstIsoDate: string, secondIsoDate: string): boolean {
  const firstDate = new Date(firstIsoDate);
  const secondDate = new Date(secondIsoDate);

  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

/**
 * Converts a UTC timestamp to the value a native `<input type="date">`
 * expects, using the browser's local time zone so the date shown for
 * editing matches what the user originally picked.
 */
export function toLocalDateInputValue(isoDateTime: string): string {
  const date = new Date(isoDateTime);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Converts a UTC timestamp to the value a native `<input type="time">`
 * expects, in the browser's local time zone.
 */
export function toLocalTimeInputValue(isoDateTime: string): string {
  const date = new Date(isoDateTime);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

/**
 * Combines a local `<input type="date">` value and `<input type="time">`
 * value into a correct UTC ISO timestamp for the backend.
 */
export function localDateTimeToIso(date: string, time: string): string {
  return new Date(`${date}T${time}`).toISOString();
}
