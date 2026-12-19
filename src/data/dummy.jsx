import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  UserCheck,
  Calendar as CalendarIcon,
  Kanban,
  FileEdit,
  Palette,
  TrendingUp,
  AreaChart as AreaChartIcon,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';

export const ACCENT_PRESETS = [
  { name: 'Zinc', hex: '#18181b', hsl: '240 5.9% 10%' },
  { name: 'Sky', hex: '#0284c7', hsl: '200.4 98% 39.4%' },
  { name: 'Teal', hex: '#0d9488', hsl: '174.7 83.9% 31.6%' },
  { name: 'Indigo', hex: '#4f46e5', hsl: '243.4 75.4% 58.6%' },
  { name: 'Emerald', hex: '#059669', hsl: '161.4 93.5% 30.4%' },
  { name: 'Rose', hex: '#e11d48', hsl: '346.8 77.2% 49.8%' }
];

export const REVENUE_DATA_7M = [
  { month: 'Jan', budget: 112, expense: 108, profit: 45 },
  { month: 'Feb', budget: 128, expense: 124, profit: 58 },
  { month: 'Mar', budget: 145, expense: 142, profit: 64 },
  { month: 'Apr', budget: 162, expense: 158, profit: 79 },
  { month: 'May', budget: 160, expense: 159, profit: 72 },
  { month: 'Jun', budget: 168, expense: 155, profit: 86 },
  { month: 'Jul', budget: 175, expense: 152, profit: 95 }
];

export const REVENUE_DATA_Q = [
  { month: 'Q1', budget: 385, expense: 374, profit: 167 },
  { month: 'Q2', budget: 490, expense: 472, profit: 237 },
  { month: 'Q3', budget: 525, expense: 460, profit: 280 },
  { month: 'Q4', budget: 610, expense: 495, profit: 345 }
];

export const SPARKLINE_EXPENSE = [
  { v: 35 }, { v: 48 }, { v: 54 }, { v: 45 }, { v: 62 }, { v: 58 }, { v: 70 }
];

export const ORDERS_DATA = [
  { id: '#ORD-9482', customer: 'Aarav Patel', item: 'MacBook Pro M4 14"', date: 'Dec 19, 2026', amount: '₹1,69,900', status: 'Completed', avatar: 'AP' },
  { id: '#ORD-9481', customer: 'Priya Sharma', item: 'Sony WH-1000XM6', date: 'Dec 18, 2026', amount: '₹29,990', status: 'Pending', avatar: 'PS' },
  { id: '#ORD-9480', customer: 'Rohan Mehta', item: 'iPad Air M3 256GB', date: 'Dec 18, 2026', amount: '₹69,900', status: 'Completed', avatar: 'RM' },
  { id: '#ORD-9479', customer: 'Sneha Desai', item: 'Keychron Q1 Pro', date: 'Dec 17, 2026', amount: '₹18,500', status: 'Cancelled', avatar: 'SD' },
  { id: '#ORD-9478', customer: 'Vikram Joshi', item: 'Dell UltraSharp 27"', date: 'Dec 16, 2026', amount: '₹54,200', status: 'Completed', avatar: 'VJ' },
  { id: '#ORD-9477', customer: 'Ananya Verma', item: 'AirPods Pro (3rd Gen)', date: 'Dec 15, 2026', amount: '₹24,900', status: 'Pending', avatar: 'AV' }
];

export const EMPLOYEES_DATA = [
  { id: 'EMP-101', name: 'Aakash Amreliya', role: 'Lead Admin & Engineer', dept: 'Engineering', status: 'Active', joined: 'Jan 2023', avatar: 'AA' },
  { id: 'EMP-102', name: 'Neha Kulkarni', role: 'Senior UI/UX Designer', dept: 'Design', status: 'Active', joined: 'Mar 2023', avatar: 'NK' },
  { id: 'EMP-103', name: 'Siddharth Rao', role: 'Product Manager', dept: 'Product', status: 'Active', joined: 'Jul 2023', avatar: 'SR' },
  { id: 'EMP-104', name: 'Meera Nair', role: 'Data Analyst', dept: 'Analytics', status: 'Pending', joined: 'Nov 2024', avatar: 'MN' },
  { id: 'EMP-105', name: 'Karan Malhotra', role: 'DevOps Specialist', dept: 'Infrastructure', status: 'Active', joined: 'Feb 2024', avatar: 'KM' }
];

export const CUSTOMERS_DATA = [
  { id: 'CUST-401', name: 'Divya Shah', email: 'divya.shah@example.in', city: 'Ahmedabad', orders: 14, spent: '₹1,42,300', status: 'Active', avatar: 'DS' },
  { id: 'CUST-402', name: 'Arjun Kapoor', email: 'arjun.k@example.in', city: 'Mumbai', orders: 8, spent: '₹89,450', status: 'Active', avatar: 'AK' },
  { id: 'CUST-403', name: 'Kavya Reddy', email: 'kavya.r@example.in', city: 'Bengaluru', orders: 21, spent: '₹2,74,900', status: 'Active', avatar: 'KR' },
  { id: 'CUST-404', name: 'Manish Gupta', email: 'manish.g@example.in', city: 'Surat', orders: 3, spent: '₹24,600', status: 'Pending', avatar: 'MG' },
  { id: 'CUST-405', name: 'Ishita Banerjee', email: 'ishita.b@example.in', city: 'Kolkata', orders: 11, spent: '₹1,18,200', status: 'Active', avatar: 'IB' }
];

export const INITIAL_KANBAN = {
  todo: [
    { id: 'k1', title: 'Redesign checkout flow', tag: 'Design', priority: 'High' },
    { id: 'k2', title: 'Add Razorpay webhook logs', tag: 'Backend', priority: 'Medium' }
  ],
  inProgress: [
    { id: 'k3', title: 'Migrate charts to Recharts v3', tag: 'Frontend', priority: 'High' }
  ],
  review: [
    { id: 'k4', title: 'Audit shadcn/ui dark mode contrast', tag: 'UI/UX', priority: 'Medium' }
  ],
  done: [
    { id: 'k5', title: 'Fix sales counter formatting (42,339)', tag: 'Bugfix', priority: 'High' }
  ]
};

export const PIE_DATA = [
  { name: 'Electronics', value: 42 },
  { name: 'Fashion', value: 24 },
  { name: 'Home & Living', value: 19 },
  { name: 'Accessories', value: 15 }
];

export const NAV_SECTIONS = [
  {
    title: 'DASHBOARD',
    items: [{ id: 'ecommerce', label: 'Ecommerce', icon: LayoutDashboard }]
  },
  {
    title: 'PAGES',
    items: [
      { id: 'orders', label: 'Orders', icon: ShoppingBag },
      { id: 'employees', label: 'Employees', icon: UserCheck },
      { id: 'customers', label: 'Customers', icon: Users }
    ]
  },
  {
    title: 'APPS',
    items: [
      { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
      { id: 'kanban', label: 'Kanban', icon: Kanban },
      { id: 'editor', label: 'Editor', icon: FileEdit },
      { id: 'color-picker', label: 'Color-Picker', icon: Palette }
    ]
  },
  {
    title: 'CHARTS',
    items: [
      { id: 'line', label: 'Line', icon: TrendingUp },
      { id: 'area', label: 'Area', icon: AreaChartIcon },
      { id: 'bar', label: 'Bar', icon: BarChart3 },
      { id: 'pie', label: 'Pie', icon: PieChartIcon }
    ]
  }
];
