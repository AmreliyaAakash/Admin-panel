import React from 'react';
import { cn } from '../lib/utils';

export const Button = ({ className, variant = 'default', size = 'default', children, ...props }) => {
  const variants = {
    default: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm hover:opacity-90',
    secondary: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] hover:opacity-80',
    outline: 'border border-[hsl(var(--input))] bg-transparent hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
    ghost: 'hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
    destructive: 'bg-rose-600 text-white shadow-sm hover:bg-rose-700'
  };
  const sizes = {
    sm: 'h-8 rounded-md px-3 text-xs',
    default: 'h-9 rounded-md px-4 py-2 text-sm',
    lg: 'h-10 rounded-md px-6 text-sm',
    icon: 'h-9 w-9 rounded-md'
  };
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
