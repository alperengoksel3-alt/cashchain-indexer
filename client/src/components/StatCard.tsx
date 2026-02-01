import React from 'react';
import { Card } from '@/components/Card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export default function StatCard({
  label,
  value,
  change,
  changeLabel,
  icon,
  trend = 'neutral',
  className,
}: StatCardProps) {
  return (
    <Card className={cn('', className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-2xl font-bold text-foreground mb-2">{value}</p>

          {change !== undefined && (
            <div className="flex items-center gap-1">
              {trend === 'up' && (
                <TrendingUp className="w-4 h-4 text-green-600" />
              )}
              {trend === 'down' && (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span
                className={cn(
                  'text-xs font-semibold',
                  trend === 'up' && 'text-green-600',
                  trend === 'down' && 'text-red-600',
                  trend === 'neutral' && 'text-muted-foreground'
                )}
              >
                {trend === 'up' ? '+' : ''}{change}% {changeLabel || 'vs last 24h'}
              </span>
            </div>
          )}
        </div>

        {icon && (
          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
