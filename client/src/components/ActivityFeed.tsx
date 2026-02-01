import React, { useState, useEffect } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Card, CardContent, CardHeader } from '@/components/Card';

interface Activity {
  id: number;
  type: 'block' | 'transaction' | 'token' | 'address';
  message: string;
  timestamp: string;
  data?: any;
}

export default function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLive, setIsLive] = useState(true);
  const { isConnected, subscribe, on, off } = useWebSocket();

  useEffect(() => {
    if (!isConnected) return;

    // Subscribe to activity feed
    subscribe('activity');

    // Listen for activity updates
    const handleActivityUpdate = (activity: Activity) => {
      setActivities(prev => [activity, ...prev.slice(0, 49)]);
    };

    on('activity_update', handleActivityUpdate);

    return () => {
      off('activity_update', handleActivityUpdate);
    };
  }, [isConnected, subscribe, on, off]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'block':
        return '📦';
      case 'transaction':
        return '💸';
      case 'token':
        return '🪙';
      case 'address':
        return '📍';
      default:
        return '📌';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'block':
        return 'bg-blue-50 border-blue-200';
      case 'transaction':
        return 'bg-green-50 border-green-200';
      case 'token':
        return 'bg-purple-50 border-purple-200';
      case 'address':
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);

    if (diffSecs < 60) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Live Activity Feed</h3>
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
          {activities.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Waiting for activity...</p>
            </div>
          ) : (
            activities.map((activity) => (
              <div
                key={activity.id}
                className={`p-3 border rounded-lg transition-all ${getActivityColor(activity.type)}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{getActivityIcon(activity.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground break-words">
                      {activity.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTime(activity.timestamp)}
                    </p>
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
