import React from 'react';

/**
 * Standard page-level header: title + optional subtitle on the left,
 * optional action (usually a Button) on the right.
 */
const PageHeader = ({ title, description, action, className = '' }) => (
  <div className={`flex flex-wrap items-center justify-between gap-4 ${className}`}>
    <div>
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">{description}</p>
      )}
    </div>
    {action}
  </div>
);

export default PageHeader;
