'use client';

import { useRouter } from 'next/navigation';
import { useCheckoutStore } from '@/lib/store/checkout-store';
import { useCartStore } from '@/lib/store/cart-store';
import { useAuthStore } from '@/lib/store/auth-store';
import { CheckoutProgress } from '@/components/checkout-progress';
import { ShippingStep } from '@/components/checkout-steps/shipping-step';
import { PaymentStep } from '@/components/checkout-steps/payment-step';
import { ReviewStep } from '@/components/checkout-steps/review-step';
import { ConfirmationStep } from '@/components/checkout-steps/confirmation-step';
import { products } from '@/lib/mock-data';

export default function CheckoutPage() {
  const router = useRouter();
  const currentStep = useCheckoutStore((state) => state.currentStep);
  const cartItems = useCartStore((state) => state.items);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());

  // Redirect to home if no items in cart
  if (cartItems.length === 0) {
    router.push('/shop');
    return null;
  }

  // Calculate totals
  const getProductById = (id: string) => products.find((p) => p.id === id);

  const subtotal = cartItems.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const shippingMethod = useCheckoutStore((state) => state.shippingMethod);
  const shippingCost = shippingMethod === 'express' ? 49.99 : shippingMethod === 'overnight' ? 99.99 : 0;
  const tax = subtotal * 0.15;
  const total = subtotal + shippingCost + tax;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
          <p className="text-muted-foreground mt-2">
            {!isAuthenticated && 'Sign in or continue as guest'}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Steps */}
          <div className="lg:col-span-2">
            <CheckoutProgress />

            {/* Step Content */}
            <div className="bg-card border border-border rounded-lg p-6">
              {currentStep === 'shipping' && <ShippingStep />}
              {currentStep === 'payment' && <PaymentStep />}
              {currentStep === 'review' && <ReviewStep />}
              {currentStep === 'confirmation' && <ConfirmationStep />}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-20">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>

              {/* Items */}
              <div className="space-y-3 mb-4 pb-4 border-b border-border">
                {cartItems.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={item.productId}
                      className="flex justify-between items-start text-sm"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">{product.name}</p>
                        <p className="text-muted-foreground text-xs">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-foreground ml-2">
                        ₵{(product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₵{subtotal.toFixed(2)}</span>
                </div>
                {shippingCost > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>₵{shippingCost.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>₵{tax.toFixed(2)}</span>
                </div>

                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-base">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">₵{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-lg">🔒</span>
                  <p className="text-muted-foreground">Your payment is secure and encrypted</p>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-lg">✓</span>
                  <p className="text-muted-foreground">30-day money-back guarantee</p>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-lg">📞</span>
                  <p className="text-muted-foreground">24/7 customer support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
