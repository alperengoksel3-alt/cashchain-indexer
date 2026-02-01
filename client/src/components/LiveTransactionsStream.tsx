import React, { useState, useEffect } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Card, CardContent, CardHeader } from '@/components/Card';

interface Transaction {
  id: number;
  hash: string;
  blockHeight: number;
  timestamp: string;
  inputs: number;
  outputs: number;
  value: number;
  fee: number;
  indexedAt: string;
}

export default function LiveTransactionsStream() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLive, setIsLive] = useState(true);
  const { isConnected, subscribe, on, off } = useWebSocket();

  useEffect(() => {
    if (!isConnected) return;

    // Subscribe to transactions
    subscribe('transactions');

    // Listen for new transactions
    const handleNewTransaction = (tx: Transaction) => {
      setTransactions(prev => [tx, ...prev.slice(0, 9)]);
    };

    on('new_transaction', handleNewTransaction);

    return () => {
      off('new_transaction', handleNewTransaction);
    };
  }, [isConnected, subscribe, on, off]);

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Live Transactions Stream</h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected && isLive ? 'bg-green-600 animate-pulse' : 'bg-gray-400'}`} />
            <span className="text-xs text-muted-foreground">
              {isConnected && isLive ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {transactions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Waiting for new transactions...</p>
            </div>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3 border border-green-200 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-foreground">
                        {tx.value.toFixed(4)} BCH
                      </span>
                      <span className="text-xs px-2 py-1 bg-green-200 text-green-900 rounded">
                        {tx.inputs} → {tx.outputs}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono break-all">
                      {formatHash(tx.hash)}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Block: #{tx.blockHeight}</span>
                      <span>Fee: {(tx.fee * 100000000).toFixed(0)} sat</span>
                      <span>{formatTime(tx.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
