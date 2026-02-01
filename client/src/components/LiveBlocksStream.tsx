import React, { useState, useEffect } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Card, CardContent, CardHeader } from '@/components/Card';

interface Block {
  id: number;
  height: number;
  hash: string;
  timestamp: string;
  transactions: number;
  size: number;
  miner: string;
  difficulty: number;
  indexedAt: string;
}

export default function LiveBlocksStream() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [isLive, setIsLive] = useState(true);
  const { isConnected, subscribe, on, off } = useWebSocket();

  useEffect(() => {
    if (!isConnected) return;

    // Subscribe to blocks
    subscribe('blocks');

    // Listen for new blocks
    const handleNewBlock = (block: Block) => {
      setBlocks(prev => [block, ...prev.slice(0, 9)]);
    };

    on('new_block', handleNewBlock);

    return () => {
      off('new_block', handleNewBlock);
    };
  }, [isConnected, subscribe, on, off]);

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Live Blocks Stream</h3>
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
          {blocks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Waiting for new blocks...</p>
            </div>
          ) : (
            blocks.map((block) => (
              <div
                key={block.id}
                className="p-3 border border-blue-200 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-foreground">
                        Block #{block.height}
                      </span>
                      <span className="text-xs px-2 py-1 bg-blue-200 text-blue-900 rounded">
                        {block.transactions} txs
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono break-all">
                      {formatHash(block.hash)}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Size: {formatSize(block.size)}</span>
                      <span>Miner: {block.miner}</span>
                      <span>{formatTime(block.timestamp)}</span>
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
