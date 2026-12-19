import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Users, Box, BarChart3, RefreshCw, ArrowUpRight, Download } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button, getStatusVariant } from '../ui';
import { PageHeader, StatCard, DataTable, AvatarCell } from '../components/common';
import { REVENUE_DATA_7M, SPARKLINE_EXPENSE, ORDERS_DATA } from '../data/dummy';
import { useStateContext } from '../context/ContextProvider';
import { useToast } from '../context/ToastContext';

const KPIS = [
  { label: 'Customers', value: '39,354', trend: '-4%', positive: false, icon: Users },
  { label: 'Products', value: '4,396', trend: '+23%', positive: true, icon: Box },
  { label: 'Sales', value: '42,339', trend: '+38%', positive: true, icon: BarChart3 },
  { label: 'Refunds', value: '39,354', trend: '-12%', positive: false, icon: RefreshCw }
];

const recentOrdersColumns = [
  { key: 'id', header: 'Order ID', className: 'font-semibold tabular-nums', cell: (o) => o.id },
  { key: 'customer', header: 'Customer', cell: (o) => <AvatarCell initials={o.avatar} label={o.customer} /> },
  { key: 'item', header: 'Item', className: 'text-[hsl(var(--muted-foreground))]', cell: (o) => o.item },
  { key: 'date', header: 'Date', className: 'text-[hsl(var(--muted-foreground))]', cell: (o) => o.date },
  { key: 'amount', header: 'Amount', className: 'font-semibold tabular-nums', cell: (o) => o.amount },
  { key: 'status', header: 'Status', cell: (o) => <Badge variant={getStatusVariant(o.status)}>{o.status}</Badge> }
];

const Ecommerce = () => {
  const { accent, darkMode } = useStateContext();
  const { showToast } = useToast();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ecommerce Overview"
        description="Welcome back, Aakash. Here's what's happening with your store today."
        action={
          <Button onClick={() => showToast('Exported dashboard summary (PDF)')}>
            <Download className="h-4 w-4" /> Download Report
          </Button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card
          className="xl:col-span-4 overflow-hidden relative border-0 text-white"
          style={{ background: `linear-gradient(135deg, ${accent.hex} 0%, #09090b 100%)` }}
        >
          <CardContent className="p-6 flex flex-col justify-between h-full min-h-[168px]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white/80">Total Earnings</p>
                <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums mt-2">₹9,83,74,893</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-6">
              <Badge className="bg-white/20 text-white border-white/20 hover:bg-white/25">
                <ArrowUpRight className="h-3 w-3 mr-1" /> +14.2% vs last month
              </Badge>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white text-zinc-900 hover:bg-zinc-100"
                onClick={() => showToast('Earnings report downloaded')}
              >
                <Download className="h-3.5 w-3.5" /> Report
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPIS.map((kpi) => (
            <StatCard key={kpi.label} {...kpi} />
          ))}
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle>Revenue Update</CardTitle>
            <CardDescription>Budget vs Expense performance (Jan – July)</CardDescription>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-[hsl(var(--muted-foreground))]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent.hex }} /> Budget
            </span>
            <span className="inline-flex items-center gap-1.5 text-[hsl(var(--muted-foreground))]">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700 dark:bg-zinc-400" /> Expense
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-6 lg:border-r lg:border-[hsl(var(--border))] lg:pr-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl font-bold tabular-nums tracking-tight">₹93,438</span>
                  <Badge variant="success">+23%</Badge>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">Budget</p>
              </div>
              <div>
                <span className="text-3xl font-bold tabular-nums tracking-tight">₹48,487</span>
                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">Expense</p>
              </div>
              <div className="h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SPARKLINE_EXPENSE}>
                    <defs>
                      <linearGradient id="shadcnAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={accent.hex} stopOpacity={0.28} />
                        <stop offset="95%" stopColor={accent.hex} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke={accent.hex} strokeWidth={2} fill="url(#shadcnAreaGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <Button className="w-full sm:w-auto" onClick={() => showToast('Revenue Update report exported')}>
                <Download className="h-4 w-4" /> Download Report
              </Button>
            </div>

            <div className="lg:col-span-8 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REVENUE_DATA_7M} barSize={26}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#27272a' : '#e4e4e7'} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#a1a1aa' : '#71717a', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#a1a1aa' : '#71717a', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: darkMode ? '#09090b' : '#ffffff',
                      borderColor: darkMode ? '#27272a' : '#e4e4e7',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="budget" name="Budget" stackId="a" fill={accent.hex} radius={[0, 0, 4, 4]} />
                  <Bar dataKey="expense" name="Expense" stackId="a" fill={darkMode ? '#a1a1aa' : '#3f3f46'} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      <DataTable
        title="Recent Orders"
        description="Latest store transactions"
        action={
          <Button variant="outline" size="sm" onClick={() => navigate('/orders')}>
            View all
          </Button>
        }
        columns={recentOrdersColumns}
        rows={ORDERS_DATA.slice(0, 4)}
      />
    </div>
  );
};

export default Ecommerce;
