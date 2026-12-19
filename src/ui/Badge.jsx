import React from 'react';
import { cn } from '../lib/utils';

export const Badge = ({ className, variant = 'default', children, ...props }) => {
  const variants = {
    default: 'border-transparent bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]',
    secondary: 'border-transparent bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]',
    outline: 'border-[hsl(var(--border))] text-[hsl(var(--foreground))]',
    destructive: 'border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400',
    success: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    warning: 'border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400'
  };
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export const getStatusVariant = (status) => {
  if (status === 'Completed' || status === 'Active') return 'success';
  if (status === 'Pending') return 'warning';
  return 'destructive';
};
