import React, { useState } from 'react';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem
} from '@/components/ui/select';

const STATUS_OPTIONS = ['Pending', 'Completed', 'Cancelled'];

const todayLabel = () =>
  new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const initialsOf = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || '—';

const EMPTY_FORM = { customer: '', item: '', amount: '', status: 'Pending' };

/**
 * Side panel form for creating a new order. Calls onCreate(order) with a
 * fully-formed order object matching the ORDERS_DATA shape.
 */
const NewOrderSheet = ({ open, onOpenChange, onCreate, nextOrderId }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const updateStatus = (value) => setForm((prev) => ({ ...prev, status: value }));

  const handleOpenChange = (next) => {
    if (!next) {
      setForm(EMPTY_FORM);
      setError('');
    }
    onOpenChange(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer.trim() || !form.item.trim() || !form.amount.trim()) {
      setError('Customer, item, and amount are required.');
      return;
    }

    const amountNumber = Number(form.amount.replace(/[^\d.]/g, ''));
    if (!amountNumber || amountNumber <= 0) {
      setError('Enter a valid amount.');
      return;
    }

    onCreate({
      id: nextOrderId,
      customer: form.customer.trim(),
      item: form.item.trim(),
      date: todayLabel(),
      amount: `₹${amountNumber.toLocaleString('en-IN')}`,
      status: form.status,
      avatar: initialsOf(form.customer)
    });

    handleOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>New Order</SheetTitle>
          <SheetDescription>Create a new customer order.</SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-6">
          <div className="space-y-1.5">
            <Label htmlFor="order-customer">Customer name</Label>
            <Input
              id="order-customer"
              value={form.customer}
              onChange={update('customer')}
              placeholder="e.g. Aarav Patel"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="order-item">Item</Label>
            <Input
              id="order-item"
              value={form.item}
              onChange={update('item')}
              placeholder='e.g. MacBook Pro M4 14"'
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="order-amount">Amount (₹)</Label>
            <Input
              id="order-amount"
              value={form.amount}
              onChange={update('amount')}
              placeholder="e.g. 29990"
              inputMode="decimal"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="order-status">Status</Label>
            <Select value={form.status} onValueChange={updateStatus}>
              <SelectTrigger id="order-status" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && <p className="text-sm text-rose-500">{error}</p>}

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" className="flex-1">Create Order</Button>
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default NewOrderSheet;
