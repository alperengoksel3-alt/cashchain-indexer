import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import DataTable from '@/components/DataTable';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Button } from '@/components/Button';
import { Search, Download } from 'lucide-react';

export default function Tokens() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Mock data for tokens
  const allTokens = [
    {
      id: 'token-1',
      symbol: 'PUMP',
      name: 'Pump Token',
      type: 'Fungible',
      holders: 1243,
      volume24h: '$45,320',
      created: '2024-01-15',
    },
    {
      id: 'token-2',
      symbol: 'OLANDO',
      name: 'Olando Token',
      type: 'Fungible',
      holders: 892,
      volume24h: '$32,150',
      created: '2024-02-01',
    },
    {
      id: 'token-3',
      symbol: 'NWB',
      name: 'NWB Token',
      type: 'Fungible',
      holders: 654,
      volume24h: '$28,900',
      created: '2024-01-20',
    },
    {
      id: 'token-4',
      symbol: 'MUSD',
      name: 'Moria USD',
      type: 'Fungible',
      holders: 432,
      volume24h: '$15,600',
      created: '2024-02-05',
    },
    {
      id: 'token-5',
      symbol: 'NFT-001',
      name: 'Cashinals NFT',
      type: 'Non-Fungible',
      holders: 156,
      volume24h: '$8,450',
      created: '2024-01-10',
    },
  ];

  const filteredTokens = allTokens.filter((token) => {
    const matchesSearch =
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterType === 'all' || token.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Tokens</h1>
          <p className="text-muted-foreground">
            Browse and analyze CashTokens on Bitcoin Cash
          </p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Search Tokens"
                placeholder="Search by symbol or name..."
                icon={<Search className="w-4 h-4" />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Select
                label="Token Type"
                options={[
                  { value: 'all', label: 'All Types' },
                  { value: 'fungible', label: 'Fungible' },
                  { value: 'non-fungible', label: 'Non-Fungible' },
                ]}
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              />

              <div className="flex items-end gap-2">
                <Button variant="secondary" size="md" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tokens Table */}
        <DataTable
          title={`Tokens (${filteredTokens.length})`}
          columns={[
            {
              key: 'symbol',
              label: 'Symbol',
              sortable: true,
              render: (value) => (
                <span className="font-semibold text-primary">{value}</span>
              ),
            },
            {
              key: 'name',
              label: 'Name',
              sortable: true,
            },
            {
              key: 'type',
              label: 'Type',
              sortable: true,
              render: (value) => (
                <span className="px-2 py-1 bg-muted rounded text-xs font-semibold">
                  {value}
                </span>
              ),
            },
            {
              key: 'holders',
              label: 'Holders',
              sortable: true,
              render: (value) => (
                <span className="font-semibold text-foreground">{value}</span>
              ),
            },
            {
              key: 'volume24h',
              label: '24h Volume',
              sortable: true,
              render: (value) => (
                <span className="text-primary font-semibold">{value}</span>
              ),
            },
            {
              key: 'created',
              label: 'Created',
              sortable: true,
              render: (value) => (
                <span className="text-muted-foreground text-sm">{value}</span>
              ),
            },
          ]}
          data={filteredTokens}
          onRowClick={(token) => {
            console.log('Token selected:', token);
          }}
        />

        {/* Token Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-muted-foreground">
                Total Tokens
              </h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">2,547</p>
              <p className="text-xs text-muted-foreground mt-1">+12 today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-muted-foreground">
                Fungible Tokens
              </h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">2,341</p>
              <p className="text-xs text-muted-foreground mt-1">91.9% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-muted-foreground">
                NFTs
              </h3>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">206</p>
              <p className="text-xs text-muted-foreground mt-1">8.1% of total</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
