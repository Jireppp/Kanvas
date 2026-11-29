import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — class name utility
 *
 * Merges Tailwind CSS classes intelligently, resolving conflicts
 * (e.g. `cn('px-4', 'px-2')` → `'px-2'`).
 *
 * Usage:
 *   import { cn } from '@/lib/utils'
 *   <div className={cn('base-class', conditional && 'extra-class')} />
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
