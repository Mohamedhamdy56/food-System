/** Merge conditional class names (no external deps). */
export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}
