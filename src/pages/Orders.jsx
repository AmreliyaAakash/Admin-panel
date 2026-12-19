import React, { useState, useMemo } from 'react';
import { Plus, Search, MoreHorizontal } from 'lucide-react';
import { Badge, Button, Input, Tabs, TabsList, TabsTrigger, getStatusVariant } from '../ui';
import { DataTable, AvatarCell, NewOrderSheet } from '../components/common';
import { ORDERS_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const ORDER_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'cancelled', label: 'Cancelled' }
];

const nextOrderId = (orders) => {
  const maxSeq = orders.reduce((max, o) => {
    const seq = Number(o.id.replace(/\D/g, ''));
    return Number.isFinite(seq) ? Math.max(max, seq) : max;
  }, 9482);
  return `#ORD-${maxSeq + 1}`;
};

const Orders = () => {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(ORDERS_DATA);
  const [orderFilter, setOrderFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [newOrderOpen, setNewOrderOpen] = useState(false);

  const filteredOrders = useMemo(
    () =>
      orders.filter((o) => {
        const matchesTab = orderFilter === 'all' || o.status.toLowerCase() === orderFilter;
        const matchesSearch =
          o.customer.toLowerCase().includes(search.toLowerCase()) ||
          o.item.toLowerCase().includes(search.toLowerCase()) ||
          o.id.toLowerCase().includes(search.toLowerCase());
        return matchesTab && matchesSearch;
      }),
    [orders, orderFilter, search]
  );

  const handleCreateOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
    showToast(`Created order ${order.id}`);
  };

  const columns = [
    { key: 'id', header: 'Order ID', className: 'font-semibold tabular-nums', cell: (o) => o.id },
    { key: 'customer', header: 'Customer', cell: (o) => <AvatarCell initials={o.avatar} label={o.customer} /> },
    { key: 'item', header: 'Item', cell: (o) => o.item },
    { key: 'date', header: 'Date', className: 'text-[hsl(var(--muted-foreground))]', cell: (o) => o.date },
    { key: 'amount', header: 'Amount', className: 'font-semibold tabular-nums', cell: (o) => o.amount },
    { key: 'status', header: 'Status', cell: (o) => <Badge variant={getStatusVariant(o.status)}>{o.status}</Badge> },
    {
      key: 'action',
      header: 'Action',
      headClassName: 'text-right',
      className: 'text-right',
      cell: (o) => (
        <Button variant="ghost" size="icon" onClick={() => showToast(`Viewing ${o.id}`)}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      )
    }
  ];

  return (
    <>
      <DataTable
        title="Orders"
        description="Manage, filter, and track customer orders"
        action={
          <Button onClick={() => setNewOrderOpen(true)}>
            <Plus className="h-4 w-4" /> New Order
          </Button>
        }
        columns={columns}
        rows={filteredOrders}
        contentClassName="space-y-4"
        emptyLabel="No orders match your filters."
        bordered
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <Tabs value={orderFilter} onValueChange={setOrderFilter}>
            <TabsList>
              {ORDER_FILTERS.map((f) => (
                <TabsTrigger key={f.value} value={f.value}>{f.label}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-[hsl(var(--muted-foreground))]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter orders..."
              className="pl-8"
            />
          </div>
        </div>
      </DataTable>

      <NewOrderSheet
        open={newOrderOpen}
        onOpenChange={setNewOrderOpen}
        onCreate={handleCreateOrder}
        nextOrderId={nextOrderId(orders)}
      />
    </>
  );
};

export default Orders;
