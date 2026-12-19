import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export const Select = ({ className, children, ...props }) => (
  <div className="relative">
    <select
      className={cn(
        'flex h-9 w-full appearance-none rounded-md border border-[hsl(var(--input))] bg-transparent px-3 py-1 pr-8 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown className="h-3.5 w-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[hsl(var(--muted-foreground))]" />
  </div>
);
