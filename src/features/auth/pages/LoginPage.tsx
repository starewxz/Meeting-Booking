import { AuthLayout } from "@/components/layout/AuthLayout";
import { useLocale } from "@/app/providers";
import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
  const { t } = useLocale();

  return (
    <AuthLayout title={t("authLoginTitle")} description={t("authLoginDescription")}>
      <LoginForm />
    </AuthLayout>
  );
}
