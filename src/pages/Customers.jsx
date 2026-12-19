import React from 'react';
import { Download } from 'lucide-react';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent,
  Badge, Button, Avatar, AvatarFallback,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  getStatusVariant
} from '../ui';
import { CUSTOMERS_DATA } from '../data/dummy';
import { useToast } from '../context/ToastContext';

const Customers = () => {
  const { showToast } = useToast();

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Customers</CardTitle>
          <CardDescription>Lifetime spend and active accounts</CardDescription>
        </div>
        <Button onClick={() => showToast('Exported customers CSV')}>
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Total Spent</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CUSTOMERS_DATA.map((c) => (
              <TableRow key={c.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="h-7 w-7"><AvatarFallback>{c.avatar}</AvatarFallback></Avatar>
                    <span className="font-medium">{c.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-[hsl(var(--muted-foreground))]">{c.email}</TableCell>
                <TableCell>{c.city}</TableCell>
                <TableCell className="tabular-nums">{c.orders}</TableCell>
                <TableCell className="font-semibold tabular-nums">{c.spent}</TableCell>
                <TableCell><Badge variant={getStatusVariant(c.status)}>{c.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Customers;
