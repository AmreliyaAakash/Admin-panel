import React from 'react';
import { cn } from '../lib/utils';

export const Tabs = ({ value, onValueChange, className, children }) => (
  <div className={cn('w-full', className)}>
    {React.Children.map(children, (child) =>
      React.isValidElement(child) ? React.cloneElement(child, { activeValue: value, onValueChange }) : child
    )}
  </div>
);

export const TabsList = ({ className, children, activeValue, onValueChange }) => (
  <div
    className={cn(
      'inline-flex h-9 items-center justify-center rounded-lg bg-[hsl(var(--muted))] p-1 text-[hsl(var(--muted-foreground))]',
      className
    )}
  >
    {React.Children.map(children, (child) =>
      React.isValidElement(child) ? React.cloneElement(child, { activeValue, onValueChange }) : child
    )}
  </div>
);

export const TabsTrigger = ({ value, className, children, activeValue, onValueChange }) => {
  const isActive = activeValue === value;
  return (
    <button
      type="button"
      onClick={() => onValueChange && onValueChange(value)}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer',
        isActive
          ? 'bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm'
          : 'hover:text-[hsl(var(--foreground))]',
        className
      )}
    >
      {children}
    </button>
  );
};
