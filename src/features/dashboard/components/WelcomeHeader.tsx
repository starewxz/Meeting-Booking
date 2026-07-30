import { useLocale } from "@/app/providers";
import type { TranslationKey } from "@/lib/i18n/translations";
import type { User } from "@/types/user";

export interface WelcomeHeaderProps {
  currentUser: User;
}

function getGreetingKey(): TranslationKey {
  const currentHour = new Date().getHours();
  if (currentHour < 12) return "dashboardGreetingMorning";
  if (currentHour < 18) return "dashboardGreetingAfternoon";
  return "dashboardGreetingEvening";
}

export function WelcomeHeader({ currentUser }: WelcomeHeaderProps) {
  const { t } = useLocale();
  const firstName = currentUser.name.split(" ")[0];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">
        {t(getGreetingKey())}, {firstName}
      </h1>
      <p className="mt-1 text-sm text-text-secondary">{t("dashboardSubtitle")}</p>
    </div>
  );
}
