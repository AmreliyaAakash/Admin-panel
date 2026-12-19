import React from 'react';
import { cn } from '../lib/utils';

export const Label = ({ className, children, ...props }) => (
  <label className={cn('text-sm font-medium leading-none', className)} {...props}>
    {children}
  </label>
);
