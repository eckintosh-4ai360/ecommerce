'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { products } from '@/lib/mock-data';
import { formatPrice } from '@/lib/product-utils';
import { useCartStore } from '@/lib/store/cart-store';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) => state.getTotal());

  const cartProducts = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...product, cartQuantity: item.quantity } : null;
    })
    .filter((item) => item !== null);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        {/* Empty Cart */}
        <div className="flex flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-muted p-4">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Your cart is empty
            </h1>
            <p className="mb-8 text-muted-foreground">
              Add items to your cart to get started with your shopping!
            </p>
            <Link href="/shop">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Shopping Cart
          </h1>
          <p className="mt-2 text-muted-foreground">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 rounded-lg border border-border bg-card p-4 sm:gap-6 sm:p-6"
                  >
                    {/* Image */}
                    <div className="relative h-24 w-24 flex-shrink-0 sm:h-32 sm:w-32">
                      <Link href={`/product/${product.id}`}>
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="rounded-lg object-cover"
                        />
                      </Link>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link href={`/product/${product.id}`} className="mb-2">
                          <h3 className="font-bold text-foreground hover:text-primary line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-2">
                          SKU: {product.sku}
                        </p>
                        <p className="font-bold text-foreground">
                          {formatPrice(product.price)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-input rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleQuantityChange(product.id, product.cartQuantity - 1)
                            }
                            className="h-8 w-8"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {product.cartQuantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleQuantityChange(product.id, product.cartQuantity + 1)
                            }
                            className="h-8 w-8"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(product.id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Subtotal */}
                    <div className="flex flex-col items-end justify-between">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground mb-1">Subtotal</p>
                        <p className="font-bold text-foreground">
                          {formatPrice(product.price * product.cartQuantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="mt-6">
                <Link href="/shop">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-lg border border-border bg-card p-6 sticky top-24">
              <h2 className="mb-4 text-lg font-bold text-foreground">Order Summary</h2>

              <div className="space-y-3 border-b border-border pb-4 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">{formatPrice(total * 0.05)}</span>
                </div>
              </div>

              <div className="mb-6 flex justify-between">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-xl font-bold text-primary">
                  {formatPrice(total * 1.05)}
                </span>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 mb-3">
                Proceed to Checkout
              </Button>

              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>

              {/* Clear Cart */}
              <button
                onClick={clearCart}
                className="mt-4 w-full text-center text-sm text-destructive hover:text-destructive/80"
              >
                Clear Cart
              </button>

              {/* Trust Badges */}
              <div className="mt-6 space-y-2 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  ✓ Secure checkout
                </p>
                <p className="text-xs text-muted-foreground">
                  ✓ 30-day returns
                </p>
                <p className="text-xs text-muted-foreground">
                  ✓ Money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
