import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  errorMessage?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, errorMessage, helperText, id, className, ...inputProps }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = errorMessage
      ? `${inputId}-error`
      : helperText
        ? `${inputId}-helper`
        : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-text-primary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={descriptionId}
          className={cn(
            "h-10 rounded-lg border bg-surface px-3 text-sm text-text-primary transition-colors placeholder:text-text-tertiary",
            "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent",
            errorMessage ? "border-danger" : "border-border",
            className,
          )}
          {...inputProps}
        />
        {errorMessage ? (
          <p id={descriptionId} className="text-sm text-danger">
            {errorMessage}
          </p>
        ) : helperText ? (
          <p id={descriptionId} className="text-sm text-text-secondary">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
