import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';
import DataTable from '@/components/DataTable';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { BarChart3, TrendingUp, Zap, Users } from 'lucide-react';

export default function Dashboard() {
  // Mock data for stats
  const stats = [
    {
      label: 'Latest Block',
      value: '850,432',
      change: 2.5,
      changeLabel: 'vs 1h ago',
      icon: <BarChart3 className="w-6 h-6 text-primary" />,
      trend: 'up' as const,
    },
    {
      label: 'Total Tokens',
      value: '2,547',
      change: 1.2,
      changeLabel: 'new today',
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      trend: 'up' as const,
    },
    {
      label: '24h Volume',
      value: '$1.2M',
      change: -0.8,
      changeLabel: 'vs yesterday',
      icon: <Zap className="w-6 h-6 text-primary" />,
      trend: 'down' as const,
    },
    {
      label: 'Active Addresses',
      value: '18,432',
      change: 5.3,
      changeLabel: 'vs 24h ago',
      icon: <Users className="w-6 h-6 text-primary" />,
      trend: 'up' as const,
    },
  ];

  // Mock data for recent transactions
  const recentTransactions = [
    {
      id: '0x1a2b3c4d5e6f7g8h9i0j',
      from: '1A1z7agoat...xkcd',
      to: '1BvBMSEYstWe...fhQc',
      amount: '1.5 BCH',
      time: '2 minutes ago',
    },
    {
      id: '0x2b3c4d5e6f7g8h9i0j1k',
      from: '1BitcoinEater...qjXj',
      to: '1A1z7agoat...xkcd',
      amount: '0.75 BCH',
      time: '5 minutes ago',
    },
    {
      id: '0x3c4d5e6f7g8h9i0j1k2l',
      from: '1BoatSLRHtKNngkdXEeobR...76THy',
      to: '1BitcoinEater...qjXj',
      amount: '2.0 BCH',
      time: '8 minutes ago',
    },
    {
      id: '0x4d5e6f7g8h9i0j1k2l3m',
      from: '1A1z7agoat...xkcd',
      to: '1BoatSLRHtKNngkdXEeobR...76THy',
      amount: '0.5 BCH',
      time: '12 minutes ago',
    },
  ];

  // Mock data for token activity
  const tokenActivity = [
    { symbol: 'PUMP', name: 'Pump Token', transfers: 1243, volume: '$45,320' },
    { symbol: 'OLANDO', name: 'Olando Token', transfers: 892, volume: '$32,150' },
    { symbol: 'NWB', name: 'NWB Token', transfers: 654, volume: '$28,900' },
    { symbol: 'MUSD', name: 'Moria USD', transfers: 432, volume: '$15,600' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time Bitcoin Cash blockchain indexing and analytics
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              changeLabel={stat.changeLabel}
              icon={stat.icon}
              trend={stat.trend}
            />
          ))}
        </div>

        {/* Recent Transactions */}
        <DataTable
          title="Recent Transactions"
          columns={[
            {
              key: 'id',
              label: 'Transaction ID',
              sortable: true,
              render: (value) => (
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  {String(value).slice(0, 16)}...
                </code>
              ),
            },
            {
              key: 'from',
              label: 'From',
              sortable: true,
              render: (value) => (
                <span className="text-sm">{value}</span>
              ),
            },
            {
              key: 'to',
              label: 'To',
              sortable: true,
              render: (value) => (
                <span className="text-sm">{value}</span>
              ),
            },
            {
              key: 'amount',
              label: 'Amount',
              sortable: true,
              render: (value) => (
                <span className="font-semibold text-foreground">{value}</span>
              ),
            },
            {
              key: 'time',
              label: 'Time',
              sortable: true,
              render: (value) => (
                <span className="text-muted-foreground text-sm">{value}</span>
              ),
            },
          ]}
          data={recentTransactions}
        />

        {/* Token Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DataTable
            title="Top Token Activity"
            columns={[
              {
                key: 'symbol',
                label: 'Symbol',
                sortable: true,
                render: (value) => (
                  <span className="font-semibold text-foreground">{value}</span>
                ),
              },
              {
                key: 'name',
                label: 'Name',
                sortable: true,
              },
              {
                key: 'transfers',
                label: 'Transfers',
                sortable: true,
                render: (value) => (
                  <span className="text-primary font-semibold">{value}</span>
                ),
              },
            ]}
            data={tokenActivity}
          />

          {/* Quick Stats Card */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-foreground">
                Network Status
              </h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">API Status</span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full" />
                  <span className="text-sm font-semibold text-green-600">
                    Operational
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">Uptime</span>
                <span className="text-sm font-semibold text-foreground">
                  99.9%
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  Last Updated
                </span>
                <span className="text-sm font-semibold text-foreground">
                  Just now
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  Indexed Blocks
                </span>
                <span className="text-sm font-semibold text-foreground">
                  850,432
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
