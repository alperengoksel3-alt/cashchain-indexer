import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import DataTable from '@/components/DataTable';
import { Input } from '@/components/Input';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Button } from '@/components/Button';
import { Search, Copy } from 'lucide-react';

export default function Addresses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);

  // Mock data for addresses
  const addresses = [
    {
      id: 'addr-1',
      address: '1A1z7agoat7aNjHZc6iPQzyU5d4v87RVD',
      balance: '12.5 BCH',
      tokens: 5,
      transactions: 342,
      firstSeen: '2023-06-15',
    },
    {
      id: 'addr-2',
      address: '1BitcoinEaterAddressDontSendMe539H',
      balance: '0 BCH',
      tokens: 0,
      transactions: 1,
      firstSeen: '2023-01-01',
    },
    {
      id: 'addr-3',
      address: '1BoatSLRHtKNngkdXEeobR76b53LETtpyT',
      balance: '45.3 BCH',
      tokens: 12,
      transactions: 892,
      firstSeen: '2023-03-20',
    },
    {
      id: 'addr-4',
      address: '1CUNEBjYrCn2y1SdiUMohaKUi4wpP326Lb',
      balance: '8.7 BCH',
      tokens: 3,
      transactions: 156,
      firstSeen: '2023-09-10',
    },
  ];

  const filteredAddresses = addresses.filter((addr) =>
    addr.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedAddressData = selectedAddress
    ? addresses.find((a) => a.id === selectedAddress)
    : null;

  // Mock transaction history
  const transactionHistory = [
    {
      id: 'tx-1',
      hash: '0x1a2b3c4d5e6f7g8h9i0j',
      type: 'Sent',
      amount: '1.5 BCH',
      to: '1BitcoinEater...qjXj',
      time: '2 hours ago',
    },
    {
      id: 'tx-2',
      hash: '0x2b3c4d5e6f7g8h9i0j1k',
      type: 'Received',
      amount: '0.75 BCH',
      from: '1A1z7agoat...xkcd',
      time: '5 hours ago',
    },
    {
      id: 'tx-3',
      hash: '0x3c4d5e6f7g8h9i0j1k2l',
      type: 'Sent',
      amount: '2.0 BCH',
      to: '1BoatSLRHtKN...76THy',
      time: '1 day ago',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Addresses</h1>
          <p className="text-muted-foreground">
            Search and analyze Bitcoin Cash addresses
          </p>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <Input
              label="Search Address"
              placeholder="Enter Bitcoin Cash address..."
              icon={<Search className="w-4 h-4" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </CardContent>
        </Card>

        {/* Addresses Table */}
        <DataTable
          title={`Addresses (${filteredAddresses.length})`}
          columns={[
            {
              key: 'address',
              label: 'Address',
              sortable: true,
              render: (value) => (
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  {String(value).slice(0, 20)}...
                </code>
              ),
            },
            {
              key: 'balance',
              label: 'Balance',
              sortable: true,
              render: (value) => (
                <span className="font-semibold text-foreground">{value}</span>
              ),
            },
            {
              key: 'tokens',
              label: 'Tokens',
              sortable: true,
              render: (value) => (
                <span className="text-primary font-semibold">{value}</span>
              ),
            },
            {
              key: 'transactions',
              label: 'Transactions',
              sortable: true,
              render: (value) => (
                <span className="text-foreground">{value}</span>
              ),
            },
            {
              key: 'firstSeen',
              label: 'First Seen',
              sortable: true,
              render: (value) => (
                <span className="text-muted-foreground text-sm">{value}</span>
              ),
            },
          ]}
          data={filteredAddresses}
          onRowClick={(addr) => setSelectedAddress(addr.id)}
        />

        {/* Address Details */}
        {selectedAddressData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Address Info */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <h3 className="text-lg font-semibold text-foreground">
                  Address Details
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Address</p>
                  <div className="flex items-center gap-2">
                    <code className="text-sm font-mono text-foreground flex-1 break-all">
                      {selectedAddressData.address}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(selectedAddressData.address);
                      }}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Balance</p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedAddressData.balance}
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Tokens</p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedAddressData.tokens}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Transactions
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedAddressData.transactions}
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      First Seen
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {selectedAddressData.firstSeen}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-foreground">
                  Quick Stats
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">
                    Avg Transaction
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    {(
                      parseFloat(selectedAddressData.balance) /
                      selectedAddressData.transactions
                    ).toFixed(4)}{' '}
                    BCH
                  </p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">
                    Tokens/Tx
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    {(
                      selectedAddressData.tokens /
                      selectedAddressData.transactions
                    ).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <p className="text-sm font-bold text-green-600">Active</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Transaction History */}
        {selectedAddressData && (
          <DataTable
            title="Recent Transactions"
            columns={[
              {
                key: 'hash',
                label: 'Transaction Hash',
                sortable: true,
                render: (value) => (
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {String(value).slice(0, 16)}...
                  </code>
                ),
              },
              {
                key: 'type',
                label: 'Type',
                sortable: true,
                render: (value) => (
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      value === 'Sent'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {value}
                  </span>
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
            data={transactionHistory}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
