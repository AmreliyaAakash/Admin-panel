import React, { useState } from 'react';
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Tabs, TabsList, TabsTrigger } from '../../ui';
import { REVENUE_DATA_7M, REVENUE_DATA_Q, PIE_DATA } from '../../data/dummy';
import { useStateContext } from '../../context/ContextProvider';

const ChartPage = ({ type }) => {
  const { accent, darkMode } = useStateContext();
  const [chartRange, setChartRange] = useState('7m');
  const chartData = chartRange === '7m' ? REVENUE_DATA_7M : REVENUE_DATA_Q;
  const pieColors = [accent.hex, '#6366f1', '#10b981', '#f59e0b'];

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle className="capitalize">{type} Chart Analytics</CardTitle>
          <CardDescription>Interactive Recharts visualization wrapped in a shadcn Card</CardDescription>
        </div>
        {type !== 'pie' && (
          <Tabs value={chartRange} onValueChange={setChartRange}>
            <TabsList>
              <TabsTrigger value="7m">7 Months</TabsTrigger>
              <TabsTrigger value="q">Quarterly</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </CardHeader>
      <CardContent>
        <div className="h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            {type === 'line' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#27272a' : '#e4e4e7'} />
                <XAxis dataKey="month" stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <YAxis stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#09090b' : '#fff', borderColor: darkMode ? '#27272a' : '#e4e4e7', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="budget" stroke={accent.hex} strokeWidth={2.5} />
                <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2.5} />
              </LineChart>
            ) : type === 'area' ? (
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#27272a' : '#e4e4e7'} />
                <XAxis dataKey="month" stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <YAxis stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#09090b' : '#fff', borderColor: darkMode ? '#27272a' : '#e4e4e7', borderRadius: '8px' }} />
                <Legend />
                <Area type="monotone" dataKey="budget" stroke={accent.hex} fill={accent.hex} fillOpacity={0.22} />
                <Area type="monotone" dataKey="expense" stroke="#71717a" fill="#71717a" fillOpacity={0.18} />
              </AreaChart>
            ) : type === 'bar' ? (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#27272a' : '#e4e4e7'} />
                <XAxis dataKey="month" stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <YAxis stroke={darkMode ? '#a1a1aa' : '#71717a'} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#09090b' : '#fff', borderColor: darkMode ? '#27272a' : '#e4e4e7', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="budget" fill={accent.hex} radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill={darkMode ? '#a1a1aa' : '#3f3f46'} radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <PieChart>
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#09090b' : '#fff', borderColor: darkMode ? '#27272a' : '#e4e4e7', borderRadius: '8px' }} />
                <Legend />
                <Pie data={PIE_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={85} outerRadius={145} paddingAngle={4}>
                  {PIE_DATA.map((_, idx) => <Cell key={idx} fill={pieColors[idx % pieColors.length]} />)}
                </Pie>
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartPage;
