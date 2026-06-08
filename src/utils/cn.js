// Lightweight className utility — wraps clsx for conditional class merging
import { clsx } from 'clsx'

/**
 * Merge class names with conditional support.
 * Usage: cn('base-class', isActive && 'active', { 'extra': condition })
 */
export function cn(...inputs) {
  return clsx(...inputs)
}
