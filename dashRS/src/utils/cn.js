import { clsx } from 'clsx';
import { PureComponent } from 'react';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge Tailwind classes dynamically with custom conflict resolution.
 * Combines clsx for conditional class merging and tailwind-merge for cleanup.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
