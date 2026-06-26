'use client';

import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 ease-smooth',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary' && [
          'bg-accent text-background-inverted',
          'hover:bg-accent-hover active:bg-accent-active',
        ],
        variant === 'ghost' && [
          'bg-transparent text-foreground-muted',
          'hover:text-foreground hover:bg-background-muted',
        ],
        variant === 'danger' && [
          'bg-transparent text-foreground-muted',
          'hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10',
        ],
        size === 'sm' && 'h-8 px-3 text-xs rounded-md',
        size === 'md' && 'h-10 px-4 text-sm rounded-lg',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
