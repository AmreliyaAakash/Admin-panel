import React from 'react';
import { cn } from '../lib/utils';

export const Avatar = ({ className, children }) => (
  <div className={cn('relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full', className)}>
    {children}
  </div>
);

export const AvatarFallback = ({ className, children }) => (
  <div
    className={cn(
      'flex h-full w-full items-center justify-center rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] text-xs font-semibold',
      className
    )}
  >
    {children}
  </div>
);
