import axios from "axios";
import type { TranslationKey } from "@/lib/i18n/translations";

interface BackendErrorBody {
  message?: string | string[];
}

export interface ApiErrorInfo {
  status: number | undefined;
  message: string;
}

/**
 * Extracts the HTTP status and a readable message from an error thrown by
 * the API client. class-validator errors arrive as a `message` array, so
 * those are joined into a single sentence.
 */
export function getApiErrorInfo(error: unknown): ApiErrorInfo {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as BackendErrorBody | undefined;
    const backendMessage = Array.isArray(body?.message)
      ? body.message.join(" ")
      : body?.message;

    return {
      status: error.response?.status,
      message: backendMessage ?? error.message,
    };
  }

  if (error instanceof Error) {
    return { status: undefined, message: error.message };
  }

  return { status: undefined, message: "Unknown error" };
}

type StatusMessageOverrides = Partial<Record<number, TranslationKey>>;

/**
 * Turns any error from the API client into a translated, human-readable
 * message. Callers can override the message for specific status codes when
 * the generic wording isn't precise enough (e.g. a 409 while creating a
 * booking should say the room is already taken, not "conflict").
 */
export function resolveErrorMessage(
  error: unknown,
  t: (key: TranslationKey) => string,
  overrides: StatusMessageOverrides = {},
): string {
  const { status } = getApiErrorInfo(error);

  if (status !== undefined && overrides[status]) {
    return t(overrides[status] as TranslationKey);
  }

  switch (status) {
    case 400:
      return t("errorValidation");
    case 401:
      return t("errorUnauthorized");
    case 403:
      return t("errorForbidden");
    case 404:
      return t("errorNotFound");
    case 409:
      return t("errorConflict");
    case undefined:
      return t("errorNetwork");
    default:
      return t("errorServer");
  }
}
