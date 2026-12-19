import React from 'react';
import { Card } from '../../ui';

const NOTIFICATIONS = [
  { title: 'New Order #ORD-9482', description: 'Aarav Patel placed ₹1,69,900 order' },
  { title: 'Budget Target Hit', description: 'July revenue exceeded forecast by 14%' }
];

const NotificationsPanel = () => (
  <Card className="absolute right-0 mt-2 w-72 p-3 space-y-2 z-50 shadow-lg">
    <p className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] px-2">
      Notifications
    </p>
    {NOTIFICATIONS.map((n) => (
      <div key={n.title} className="p-2 rounded-md hover:bg-[hsl(var(--muted))] text-xs">
        <p className="font-semibold">{n.title}</p>
        <p className="text-[hsl(var(--muted-foreground))]">{n.description}</p>
      </div>
    ))}
  </Card>
);

export default NotificationsPanel;
