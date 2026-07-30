import type { LucideIcon } from "lucide-react";

export interface QuickAction {
  label: string;
  description: string;
  icon: LucideIcon;
  onSelect: () => void;
}

export interface QuickActionsPanelProps {
  actions: QuickAction[];
}

export function QuickActionsPanel({ actions }: QuickActionsPanelProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={action.onSelect}
          className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-left transition-shadow hover:shadow-md"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
            <action.icon className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-text-primary">{action.label}</p>
            <p className="mt-0.5 text-sm text-text-secondary">{action.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
