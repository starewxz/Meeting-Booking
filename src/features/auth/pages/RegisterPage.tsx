import { AuthLayout } from "@/components/layout/AuthLayout";
import { useLocale } from "@/app/providers";
import { RegisterForm } from "../components/RegisterForm";

export function RegisterPage() {
  const { t } = useLocale();

  return (
    <AuthLayout
      title={t("authRegisterTitle")}
      description={t("authRegisterDescription")}
    >
      <RegisterForm />
    </AuthLayout>
  );
}
