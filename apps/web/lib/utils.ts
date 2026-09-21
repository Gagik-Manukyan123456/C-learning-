/**
 * Merges class names; a zero-dep clsx replacement.
 */
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}
