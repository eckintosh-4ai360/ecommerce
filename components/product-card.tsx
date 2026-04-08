'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/product-utils';
import { useWishlistStore } from '@/lib/store/wishlist-store';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, addItem, removeItem } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeItem(product.id);
    } else {
      addItem(product.id);
    }
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer rounded-lg border border-border bg-card transition-all hover:shadow-md overflow-hidden">
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-muted sm:h-56">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute right-3 top-3 rounded-full bg-accent text-accent-foreground px-2 py-1 text-xs font-bold">
              -{discount}%
            </div>
          )}

          {/* Stock Status Badge */}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/50">
              <span className="rounded-lg bg-background px-4 py-2 text-sm font-bold text-foreground">
                Out of Stock
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleWishlistToggle}
            className="absolute left-3 top-3 bg-background/80 hover:bg-background"
            aria-label="Add to wishlist"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                inWishlist ? 'fill-accent text-accent' : 'text-foreground'
              }`}
            />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category Badge */}
          <p className="text-xs font-medium uppercase text-primary mb-1">
            {product.category}
          </p>

          {/* Title */}
          <h3 className="mb-2 line-clamp-2 font-bold text-foreground text-sm">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mb-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-accent text-accent'
                      : 'fill-muted text-muted'
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            variant="default"
            size="sm"
            className="w-full"
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart' : 'Unavailable'}
          </Button>
        </div>
      </div>
    </Link>
  );
}
