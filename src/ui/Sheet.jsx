import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
import { Separator } from './Separator';

export const Sheet = ({ open, onOpenChange, title, description, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={() => onOpenChange(false)} />
      <div className="relative z-50 flex h-full w-full max-w-sm flex-col border-l border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            {description && <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{description}</p>}
          </div>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <Separator className="my-4" />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};
