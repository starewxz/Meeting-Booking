type ClassValue = string | number | boolean | null | undefined;

/**
 * Joins conditional class names into a single string, skipping falsy values.
 */
export function cn(...classValues: ClassValue[]): string {
  return classValues.filter(Boolean).join(" ");
}
