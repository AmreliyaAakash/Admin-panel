import React from 'react';
import { Avatar, AvatarFallback } from '../../ui';

/**
 * Avatar initials + a primary label, used in any table/list row that
 * identifies a person (customer, employee, order's buyer, ...).
 */
const AvatarCell = ({ initials, label, size = 'h-7 w-7' }) => (
  <div className="flex items-center gap-2.5">
    <Avatar className={size}>
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
    <span className="font-medium">{label}</span>
  </div>
);

export default AvatarCell;
