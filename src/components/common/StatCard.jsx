import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardHeader, CardContent, Badge } from '../../ui';

/**
 * Small KPI tile: label, icon, big value, and a trend badge.
 */
const StatCard = ({ label, value, icon, trend, positive, trendSuffix = 'this month' }) => {
  const Icon = icon;
  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between pb-2 p-5">
        <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">{label}</span>
        <div className="h-8 w-8 rounded-md bg-[hsl(var(--secondary))] flex items-center justify-center">
          <Icon className="h-4 w-4 text-[hsl(var(--foreground))]" />
        </div>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="text-2xl font-bold tabular-nums tracking-tight">{value}</div>
        {trend && (
          <div className="mt-2 flex items-center gap-1.5">
            <Badge variant={positive ? 'success' : 'destructive'}>
              {positive ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
              {trend}
            </Badge>
            {trendSuffix && (
              <span className="text-[11px] text-[hsl(var(--muted-foreground))]">{trendSuffix}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
