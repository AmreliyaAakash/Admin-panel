import React from 'react';
import { cn } from '../lib/utils';

export const Table = ({ className, children }) => (
  <div className="relative w-full overflow-auto">
    <table className={cn('w-full caption-bottom text-sm', className)}>{children}</table>
  </div>
);

export const TableHeader = ({ className, children }) => (
  <thead className={cn('[&_tr]:border-b [&_tr]:border-[hsl(var(--border))]', className)}>
    {children}
  </thead>
);

export const TableBody = ({ className, children }) => (
  <tbody className={cn('[&_tr:last-child]:border-0', className)}>{children}</tbody>
);

export const TableRow = ({ className, children }) => (
  <tr
    className={cn(
      'border-b border-[hsl(var(--border))] transition-colors hover:bg-[hsl(var(--muted))]/60',
      className
    )}
  >
    {children}
  </tr>
);

export const TableHead = ({ className, children }) => (
  <th
    className={cn(
      'h-10 px-4 text-left align-middle font-medium text-[hsl(var(--muted-foreground))] text-xs uppercase tracking-wider whitespace-nowrap',
      className
    )}
  >
    {children}
  </th>
);

export const TableCell = ({ className, children, ...props }) => (
  <td className={cn('px-4 py-3 align-middle', className)} {...props}>{children}</td>
);
