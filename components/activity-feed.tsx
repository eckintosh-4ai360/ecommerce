'use client';

import { Package, Heart, ShoppingCart, Clock, Truck, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface Activity {
  id: string;
  type: 'order' | 'wishlist' | 'purchase' | 'shipment' | 'review';
  title: string;
  description: string;
  timestamp: string;
  icon?: React.ReactNode;
  status?: 'pending' | 'completed' | 'in-progress';
}

interface ActivityFeedProps {
  activities?: Activity[];
}

export function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  const defaultActivities: Activity[] = [
    {
      id: '1',
      type: 'shipment',
      title: 'Order Shipped',
      description: 'Your order #ORD-2024-001 has been shipped',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
    },
    {
      id: '2',
      type: 'purchase',
      title: 'Purchase Completed',
      description: 'You purchased Premium Dress Shirt for ₵249.99',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
    },
    {
      id: '3',
      type: 'wishlist',
      title: 'Item Added to Wishlist',
      description: 'You added Wireless Headphones to your wishlist',
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
    },
  ];

  const displayActivities = activities.length > 0 ? activities : defaultActivities;

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <ShoppingCart className="h-5 w-5 text-blue-600" />;
      case 'shipment':
        return <Truck className="h-5 w-5 text-purple-600" />;
      case 'purchase':
        return <Package className="h-5 w-5 text-green-600" />;
      case 'wishlist':
        return <Heart className="h-5 w-5 text-red-600" />;
      case 'review':
        return <Check className="h-5 w-5 text-yellow-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return then.toLocaleDateString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayActivities.map((activity) => (
            <div key={activity.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
              <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-muted">
                {getIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{getTimeAgo(activity.timestamp)}</p>
              </div>
              {activity.status === 'completed' && (
                <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
