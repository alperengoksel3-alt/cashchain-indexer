import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { blocksAPI, transactionsAPI, indexingAPI } from '@/lib/api';
import StatCard from '@/components/StatCard';
import DataTable from '@/components/DataTable';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/Card';
import ActivityFeed from '@/components/ActivityFeed';
import LiveBlocksStream from '@/components/LiveBlocksStream';
import LiveTransactionsStream from '@/components/LiveTransactionsStream';

export default function Dashboard() {
  const { user } = useAuth();
  const [blocks, setBlocks] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [indexingStatus, setIndexingStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [blocksData, txsData, statusData] = await Promise.all([
          blocksAPI.getRecent(10),
          transactionsAPI.getRecent(10),
          indexingAPI.getStatus()
        ]);

        setBlocks(blocksData);
        setTransactions(txsData);
        setIndexingStatus(statusData);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-600">Loading...</p>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    {
      label: 'Total Blocks',
      value: indexingStatus?.totalBlocks || 0,
      change: 2.5,
      changeLabel: 'vs 1h ago',
      trend: 'up' as const,
    },
    {
      label: 'Total Transactions',
      value: indexingStatus?.totalTransactions || 0,
      change: 1.2,
      changeLabel: 'new today',
      trend: 'up' as const,
    },
    {
      label: 'Total Tokens',
      value: indexingStatus?.totalTokens || 0,
      change: -0.8,
      changeLabel: 'vs yesterday',
      trend: 'down' as const,
    },
    {
      label: 'Last Block Height',
      value: indexingStatus?.lastIndexedBlock || 0,
      change: 5.3,
      changeLabel: 'vs 24h ago',
      trend: 'up' as const,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.username}! Real-time Bitcoin Cash blockchain indexing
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
              trend={stat.trend}
            />
          ))}
        </div>

        {/* Recent Blocks */}
        {blocks.length > 0 && (
          <DataTable
            title="Recent Blocks"
            columns={[
              {
                key: 'height',
                label: 'Height',
                sortable: true,
                render: (value) => (
                  <span className="font-semibold text-foreground">{value}</span>
                ),
              },
              {
                key: 'hash',
                label: 'Hash',
                sortable: true,
                render: (value) => (
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {String(value).slice(0, 16)}...
                  </code>
                ),
              },
              {
                key: 'transactions',
                label: 'Transactions',
                sortable: true,
              },
              {
                key: 'size',
                label: 'Size (bytes)',
                sortable: true,
              },
              {
                key: 'miner',
                label: 'Miner',
                sortable: true,
              },
            ]}
            data={blocks}
          />
        )}

        {/* Recent Transactions */}
        {transactions.length > 0 && (
          <DataTable
            title="Recent Transactions"
            columns={[
              {
                key: 'hash',
                label: 'Hash',
                sortable: true,
                render: (value) => (
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {String(value).slice(0, 16)}...
                  </code>
                ),
              },
              {
                key: 'blockHeight',
                label: 'Block Height',
                sortable: true,
              },
              {
                key: 'inputs',
                label: 'Inputs',
                sortable: true,
              },
              {
                key: 'outputs',
                label: 'Outputs',
                sortable: true,
              },
              {
                key: 'value',
                label: 'Value (BCH)',
                sortable: true,
                render: (value) => (
                  <span className="font-semibold text-foreground">{value}</span>
                ),
              },
            ]}
            data={transactions}
          />
        )}

        {/* Live Streams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LiveBlocksStream />
          <LiveTransactionsStream />
        </div>

        {/* Activity Feed */}
        <ActivityFeed />

        {/* Network Status */}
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
          </CardContent>
        </Card>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {error}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
