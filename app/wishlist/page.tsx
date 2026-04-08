'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { products } from '@/lib/mock-data';
import { useWishlistStore } from '@/lib/store/wishlist-store';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const wishlistItems = useWishlistStore((state) => state.items);

  const wishlistProducts = wishlistItems
    .map((item) => products.find((p) => p.id === item.productId))
    .filter((product) => product !== undefined);

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        {/* Empty Wishlist */}
        <div className="flex flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-muted p-4">
                <Heart className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Your wishlist is empty
            </h1>
            <p className="mb-8 text-muted-foreground">
              Start adding products to your wishlist to save them for later!
            </p>
            <Link href="/shop">
              <Button size="lg">Browse Products</Button>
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
            My Wishlist
          </h1>
          <p className="mt-2 text-muted-foreground">
            {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Continue Shopping */}
          <div className="mt-12 text-center">
            <p className="mb-4 text-muted-foreground">
              Looking for more products?
            </p>
            <Link href="/shop">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
