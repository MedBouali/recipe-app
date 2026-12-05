import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

export function Input({ className, type = 'text', ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn(
        [
          'flex h-11 w-full rounded-input',
          'border border-border bg-surface',
          'px-4 py-2 text-sm text-foreground',
          'placeholder:text-muted',
          'transition-colors',
          'focus-visible:outline-none',
          'focus-visible:ring-2 focus-visible:ring-primary',
          'disabled:cursor-not-allowed disabled:opacity-50',
        ],
        className,
      )}
      {...props}
    />
  );
}
