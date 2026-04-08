'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart-store';
import { useCheckoutStore } from '@/lib/store/checkout-store';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/mock-data';

export function ReviewStep() {
  const cartItems = useCartStore((state) => state.items);
  const shippingAddress = useCheckoutStore((state) => state.shippingAddress);
  const shippingMethod = useCheckoutStore((state) => state.shippingMethod);
  const paymentMethod = useCheckoutStore((state) => state.paymentMethod);
  const previousStep = useCheckoutStore((state) => state.previousStep);
  const nextStep = useCheckoutStore((state) => state.nextStep);

  const getProductById = (id: string) => products.find((p) => p.id === id);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const shippingCost = shippingMethod === 'express' ? 49.99 : shippingMethod === 'overnight' ? 99.99 : 0;
  const tax = subtotal * 0.15; // 15% tax
  const total = subtotal + shippingCost + tax;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate order ID
    const orderId = `ORD-${Date.now()}`;
    useCheckoutStore.setState({ orderId });
    nextStep();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Order Review</h2>
      </div>

      {/* Order Summary */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Order Items</h3>
        <div className="border border-border rounded-lg divide-y">
          {cartItems.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-medium text-foreground">
                  ₵{(product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shipping Address */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Shipping Address</h3>
        <div className="p-4 bg-muted/20 rounded-lg border border-border">
          <p className="font-medium text-foreground">
            {shippingAddress?.firstName} {shippingAddress?.lastName}
          </p>
          <p className="text-sm text-muted-foreground">{shippingAddress?.street}</p>
          {shippingAddress?.streetLine2 && (
            <p className="text-sm text-muted-foreground">{shippingAddress.streetLine2}</p>
          )}
          <p className="text-sm text-muted-foreground">
            {shippingAddress?.city}, {shippingAddress?.region} {shippingAddress?.postalCode}
          </p>
          <p className="text-sm text-muted-foreground">{shippingAddress?.country}</p>
          <p className="text-sm text-muted-foreground mt-2">Phone: {shippingAddress?.phone}</p>
        </div>
      </div>

      {/* Shipping Method */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Shipping Method</h3>
        <div className="p-4 bg-muted/20 rounded-lg border border-border">
          <p className="font-medium text-foreground capitalize">
            {shippingMethod === 'express'
              ? 'Express Shipping (2-3 days)'
              : shippingMethod === 'overnight'
              ? 'Overnight Shipping'
              : 'Standard Shipping (5-7 days)'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">₵{shippingCost.toFixed(2)}</p>
        </div>
      </div>

      {/* Payment Method */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Payment Method</h3>
        <div className="p-4 bg-muted/20 rounded-lg border border-border">
          <p className="font-medium text-foreground capitalize">
            {paymentMethod === 'card' ? 'Credit/Debit Card' : 'Bank Transfer'}
          </p>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 p-4 bg-muted/20 rounded-lg border border-border">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground">₵{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground">₵{shippingCost.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax (15%)</span>
          <span className="text-foreground">₵{tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
          <span className="text-foreground">Total</span>
          <span className="text-foreground">₵{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Terms & Conditions */}
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1" required />
        <span className="text-sm text-muted-foreground">
          I agree to the{' '}
          <Link href="#" className="text-primary hover:underline">
            terms and conditions
          </Link>
          {' '}and{' '}
          <Link href="#" className="text-primary hover:underline">
            privacy policy
          </Link>
        </span>
      </label>

      {/* Buttons */}
      <form onSubmit={handleSubmitOrder} className="flex gap-3 pt-6">
        <Button
          type="button"
          onClick={previousStep}
          variant="outline"
          className="flex-1"
        >
          Back
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          Place Order
        </Button>
      </form>
    </div>
  );
}
