import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  errorMessage?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, errorMessage, id, className, ...selectProps }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-text-primary"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(errorMessage)}
            className={cn(
              "h-10 w-full appearance-none rounded-lg border bg-surface pl-3 pr-9 text-sm text-text-primary transition-colors",
              "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent",
              errorMessage ? "border-danger" : "border-border",
              className,
            )}
            {...selectProps}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-tertiary"
            aria-hidden="true"
          />
        </div>
        {errorMessage && <p className="text-sm text-danger">{errorMessage}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
