import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility to merge tailwind classes safely with priority handling.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
