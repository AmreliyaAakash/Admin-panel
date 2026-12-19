import React from 'react';
import { Download } from 'lucide-react';
import { Badge, Button, getStatusVariant } from '../ui';
import { DataTable, AvatarCell } from '../components/common';
import { CUSTOMERS_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const columns = [
  { key: 'customer', header: 'Customer', cell: (c) => <AvatarCell initials={c.avatar} label={c.name} /> },
  { key: 'email', header: 'Email', className: 'text-[hsl(var(--muted-foreground))]', cell: (c) => c.email },
  { key: 'city', header: 'City', cell: (c) => c.city },
  { key: 'orders', header: 'Orders', className: 'tabular-nums', cell: (c) => c.orders },
  { key: 'spent', header: 'Total Spent', className: 'font-semibold tabular-nums', cell: (c) => c.spent },
  { key: 'status', header: 'Status', cell: (c) => <Badge variant={getStatusVariant(c.status)}>{c.status}</Badge> }
];

const Customers = () => {
  const { showToast } = useToast();

  return (
    <DataTable
      title="Customers"
      description="Lifetime spend and active accounts"
      action={
        <Button onClick={() => showToast('Exported customers CSV')}>
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      }
      columns={columns}
      rows={CUSTOMERS_DATA}
    />
  );
};

export default Customers;
