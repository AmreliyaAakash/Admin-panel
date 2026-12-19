import React, { useState, useMemo } from 'react';
import { Plus, Search, MoreHorizontal } from 'lucide-react';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent,
  Badge, Button, Input, Avatar, AvatarFallback,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  Tabs, TabsList, TabsTrigger,
  getStatusVariant
} from '../ui';
import { ORDERS_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const Orders = () => {
  const { showToast } = useToast();
  const [orderFilter, setOrderFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredOrders = useMemo(
    () =>
      ORDERS_DATA.filter((o) => {
        const matchesTab = orderFilter === 'all' || o.status.toLowerCase() === orderFilter;
        const matchesSearch =
          o.customer.toLowerCase().includes(search.toLowerCase()) ||
          o.item.toLowerCase().includes(search.toLowerCase()) ||
          o.id.toLowerCase().includes(search.toLowerCase());
        return matchesTab && matchesSearch;
      }),
    [orderFilter, search]
  );

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Orders</CardTitle>
          <CardDescription>Manage, filter, and track customer orders</CardDescription>
        </div>
        <Button onClick={() => showToast('Opened Create Order dialog')}>
          <Plus className="h-4 w-4" /> New Order
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs value={orderFilter} onValueChange={setOrderFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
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
        <div className="rounded-md border border-[hsl(var(--border))]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-semibold tabular-nums">{o.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-7 w-7"><AvatarFallback>{o.avatar}</AvatarFallback></Avatar>
                      <span className="font-medium">{o.customer}</span>
                    </div>
                  </TableCell>
                  <TableCell>{o.item}</TableCell>
                  <TableCell className="text-[hsl(var(--muted-foreground))]">{o.date}</TableCell>
                  <TableCell className="font-semibold tabular-nums">{o.amount}</TableCell>
                  <TableCell><Badge variant={getStatusVariant(o.status)}>{o.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => showToast(`Viewing ${o.id}`)}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default Orders;
