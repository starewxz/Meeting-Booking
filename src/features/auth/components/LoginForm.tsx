import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth, useLocale } from "@/app/providers";
import { resolveErrorMessage } from "@/lib/api";
import type { LoginFormValues } from "../types";

export function LoginForm() {
  const { t } = useLocale();
  const { login } = useAuth();
  const [formValues, setFormValues] = useState<LoginFormValues>({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      await login(formValues);
    } catch (error) {
      setSubmitError(
        resolveErrorMessage(error, t, { 401: "authInvalidCredentialsError" }),
      );
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label={t("authEmailLabel")}
        type="email"
        autoComplete="email"
        required
        value={formValues.email}
        onChange={(event) =>
          setFormValues((previous) => ({ ...previous, email: event.target.value }))
        }
      />
      <Input
        label={t("authPasswordLabel")}
        type="password"
        autoComplete="current-password"
        required
        value={formValues.password}
        onChange={(event) =>
          setFormValues((previous) => ({
            ...previous,
            password: event.target.value,
          }))
        }
      />
      {submitError && <p className="text-sm text-danger">{submitError}</p>}
      <Button type="submit" size="lg" className="mt-2" isLoading={isSubmitting}>
        {t("authSignInButton")}
      </Button>
      <p className="text-center text-sm text-text-secondary">
        {t("authNoAccountPrompt")}{" "}
        <Link
          to="/register"
          className="font-medium text-accent hover:text-accent-hover"
        >
          {t("authCreateAccountLink")}
        </Link>
      </p>
    </form>
  );
}
