import { cn } from "@/lib/utils/cn";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: AvatarSize;
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
};

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({ name, imageUrl, size = "md" }: AvatarProps) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={cn("rounded-full object-cover", sizeStyles[size])}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-accent-subtle font-semibold text-accent",
        sizeStyles[size],
      )}
    >
      {getInitials(name)}
    </span>
  );
}
