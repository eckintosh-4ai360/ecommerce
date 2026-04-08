'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/mock-data';

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingAddress: {
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
  shippedAt?: string;
  deliveredAt?: string;
}

const statusSteps = [
  { key: 'processing', label: 'Processing', icon: '📦' },
  { key: 'shipped', label: 'Shipped', icon: '🚚' },
  { key: 'delivered', label: 'Delivered', icon: '✓' },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
};

export default function OrderDetailsPage({ params }: { params: { orderId: string } }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching order data
    const mockOrder: Order = {
      id: params.orderId,
      items: [
        {
          productId: '1',
          productName: 'Classic Cotton T-Shirt',
          quantity: 2,
          price: 29.99,
        },
        {
          productId: '2',
          productName: 'Premium Denim Jeans',
          quantity: 1,
          price: 79.99,
        },
      ],
      total: 189.97,
      status: 'shipped',
      shippingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        street: '123 Main Street',
        city: 'Accra',
        region: 'Greater Accra',
        postalCode: '00233',
        country: 'Ghana',
      },
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      shippedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    };

    // Simulate API call delay
    setTimeout(() => {
      setOrder(mockOrder);
      setIsLoading(false);
    }, 500);
  }, [params.orderId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-32"></div>
            <div className="h-4 bg-muted rounded w-48"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Order Not Found</h1>
          <p className="text-muted-foreground mb-6">
            We couldn&apos;t find the order you&apos;re looking for.
          </p>
          <Link href="/shop">
            <Button className="bg-primary hover:bg-primary/90">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentStatusIndex = statusSteps.findIndex((step) => step.key === order.status);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Order Details</h1>
            <p className="text-muted-foreground mt-1">Order {order.id}</p>
          </div>
          <div className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </div>
        </div>

        {/* Delivery Status */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-6">Delivery Status</h2>
          <div className="space-y-6">
            {/* Timeline */}
            <div className="flex">
              {statusSteps.map((step, index) => (
                <div key={step.key} className="flex-1 relative">
                  {/* Step Circle */}
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full text-xl ${
                      index <= currentStatusIndex
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {step.icon}
                  </div>

                  {/* Connector Line */}
                  {index < statusSteps.length - 1 && (
                    <div
                      className={`absolute top-5 left-1/2 w-full h-0.5 ${
                        index < currentStatusIndex ? 'bg-primary' : 'bg-muted'
                      }`}
                      style={{ width: 'calc(100% - 20px)', left: 'calc(50% + 5px)' }}
                    ></div>
                  )}

                  {/* Label */}
                  <p className="mt-2 text-sm font-medium text-foreground">{step.label}</p>
                  {step.key === 'shipped' && order.shippedAt && (
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.shippedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Tracking Info */}
            {order.status === 'shipped' && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-900 mb-1">Tracking Number</p>
                <p className="text-lg font-mono text-blue-900">FDX-GH-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                <p className="text-xs text-blue-700 mt-2">Track your package in real-time</p>
              </div>
            )}
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.productName}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium text-foreground">₵{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-6 pt-6 border-t border-border space-y-2">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₵{(order.total * 0.87).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax (15%)</span>
              <span>₵{(order.total * 0.13).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-2">
              <span className="text-foreground">Total</span>
              <span className="text-primary">₵{order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Shipping Address</h3>
            <div className="space-y-1 text-sm">
              <p className="font-medium text-foreground">
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              </p>
              <p className="text-muted-foreground">{order.shippingAddress.street}</p>
              <p className="text-muted-foreground">
                {order.shippingAddress.city}, {order.shippingAddress.region}
              </p>
              <p className="text-muted-foreground">{order.shippingAddress.postalCode}</p>
              <p className="text-muted-foreground">{order.shippingAddress.country}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Order Information</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Order Number</p>
                <p className="font-mono font-medium text-foreground">{order.id}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Order Date</p>
                <p className="font-medium text-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Payment Status</p>
                <p className="font-medium text-green-600">Paid</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link href="/account" className="flex-1">
            <Button variant="outline" className="w-full">
              View All Orders
            </Button>
          </Link>
          <Link href="/shop" className="flex-1">
            <Button className="w-full bg-primary hover:bg-primary/90">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
