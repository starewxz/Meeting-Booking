import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth, useLocale } from "@/app/providers";
import { resolveErrorMessage } from "@/lib/api";
import type { RegisterFormValues } from "../types";

export function RegisterForm() {
  const { t } = useLocale();
  const { register } = useAuth();
  const [formValues, setFormValues] = useState<RegisterFormValues>({
    name: "",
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
      await register(formValues);
    } catch (error) {
      setSubmitError(
        resolveErrorMessage(error, t, {
          409: "authEmailAlreadyRegisteredError",
          400: "errorValidation",
        }),
      );
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label={t("authNameLabel")}
        type="text"
        autoComplete="name"
        required
        minLength={2}
        maxLength={100}
        value={formValues.name}
        onChange={(event) =>
          setFormValues((previous) => ({ ...previous, name: event.target.value }))
        }
      />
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
        autoComplete="new-password"
        required
        minLength={8}
        maxLength={72}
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
        {t("authCreateAccountButton")}
      </Button>
      <p className="text-center text-sm text-text-secondary">
        {t("authHasAccountPrompt")}{" "}
        <Link to="/login" className="font-medium text-accent hover:text-accent-hover">
          {t("authSignInLink")}
        </Link>
      </p>
    </form>
  );
}
