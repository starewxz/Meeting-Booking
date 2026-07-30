import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  errorMessage?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { label, errorMessage, helperText, id, className, rows = 4, ...textareaProps },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const descriptionId = errorMessage
      ? `${textareaId}-error`
      : helperText
        ? `${textareaId}-helper`
        : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-text-primary"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={descriptionId}
          className={cn(
            "resize-none rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary transition-colors placeholder:text-text-tertiary",
            "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent",
            errorMessage ? "border-danger" : "border-border",
            className,
          )}
          {...textareaProps}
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

Textarea.displayName = "Textarea";
