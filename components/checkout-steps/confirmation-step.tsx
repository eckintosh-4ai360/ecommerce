'use client';

import Link from 'next/link';
import { useCheckoutStore } from '@/lib/store/checkout-store';
import { useCartStore } from '@/lib/store/cart-store';
import { Button } from '@/components/ui/button';

export function ConfirmationStep() {
  const orderId = useCheckoutStore((state) => state.orderId);
  const shippingAddress = useCheckoutStore((state) => state.shippingAddress);
  const clearCart = useCartStore((state) => state.clearCart);
  const resetCheckout = useCheckoutStore((state) => state.reset);

  const handleContinueShopping = () => {
    clearCart();
    resetCheckout();
  };

  return (
    <div className="text-center space-y-6">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Message */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Order Confirmed!</h2>
        <p className="text-muted-foreground">
          Thank you for your purchase. We&apos;re preparing your order.
        </p>
      </div>

      {/* Order Number */}
      <div className="p-4 bg-muted/20 rounded-lg border border-border">
        <p className="text-sm text-muted-foreground mb-1">Order Number</p>
        <p className="text-2xl font-bold text-foreground font-mono">{orderId}</p>
      </div>

      {/* Order Details */}
      <div className="space-y-4 text-left">
        <div className="p-4 bg-muted/20 rounded-lg border border-border">
          <h3 className="font-semibold text-foreground mb-2">Shipping To</h3>
          <p className="text-sm text-muted-foreground">
            {shippingAddress?.firstName} {shippingAddress?.lastName}
          </p>
          <p className="text-sm text-muted-foreground">{shippingAddress?.street}</p>
          <p className="text-sm text-muted-foreground">
            {shippingAddress?.city}, {shippingAddress?.region}
          </p>
        </div>

        <div className="p-4 bg-muted/20 rounded-lg border border-border">
          <h3 className="font-semibold text-foreground mb-2">What&apos;s Next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ You will receive a confirmation email shortly</li>
            <li>✓ Track your order in your account dashboard</li>
            <li>✓ Your package will arrive in 5-7 business days</li>
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-6">
        <Link href={`/orders/${orderId}`}>
          <Button className="w-full bg-primary hover:bg-primary/90">
            View Order Details
          </Button>
        </Link>
        <Link href="/shop" onClick={handleContinueShopping}>
          <Button variant="outline" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>

      {/* Support */}
      <p className="text-sm text-muted-foreground">
        Have a question?{' '}
        <Link href="#" className="text-primary hover:underline">
          Contact support
        </Link>
      </p>
    </div>
  );
}
