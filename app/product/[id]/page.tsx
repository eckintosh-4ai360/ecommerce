'use client';

import { useState } from 'react';
import { Heart, Minus, Plus, Share2 } from 'lucide-react';
import { products } from '@/lib/mock-data';
import { formatPrice, calculateDiscount, getRelatedProducts } from '@/lib/product-utils';
import { useCartStore } from '@/lib/store/cart-store';
import { useWishlistStore } from '@/lib/store/wishlist-store';
import { ProductGallery } from '@/components/product-gallery';
import { ReviewCard } from '@/components/review-card';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');

  const addToCart = useCartStore((state) => state.addItem);
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const inWishlist = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground">Product Not Found</h1>
          <p className="text-muted-foreground">The product you&apos;re looking for doesn&apos;t exist.</p>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product, products, 4);
  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    // Reset quantity after adding
    setQuantity(1);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  return (
    <div className="bg-background">
      {/* Product Section */}
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            {/* Gallery */}
            <div>
              <ProductGallery images={product.images} productName={product.name} />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between">
              {/* Category & Title */}
              <div>
                <p className="text-xs font-medium uppercase text-primary mb-2">
                  {product.category}
                </p>
                <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`h-5 w-5 ${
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
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="mb-6 flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="rounded-full bg-accent text-accent-foreground px-3 py-1 text-sm font-bold">
                        Save {discount}%
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="mb-6 text-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Specifications */}
                <div className="mb-8 rounded-lg border border-border bg-muted/20 p-4">
                  <h3 className="mb-3 font-bold text-foreground">Key Specifications</h3>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-sm text-muted-foreground capitalize">
                          {key}:
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stock Status */}
                <div className="mb-6">
                  {product.inStock ? (
                    <p className="text-sm font-medium text-green-600">In Stock</p>
                  ) : (
                    <p className="text-sm font-medium text-red-600">Out of Stock</p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                {/* Quantity Selector */}
                {product.inStock && (
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-foreground">Quantity:</span>
                    <div className="flex items-center border border-input rounded-lg">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleQuantityChange(-1)}
                        className="h-10 w-10"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center font-medium text-foreground">
                        {quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleQuantityChange(1)}
                        className="h-10 w-10"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="flex-1 bg-primary hover:bg-primary/90"
                    disabled={!product.inStock}
                    onClick={handleAddToCart}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleWishlist}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        inWishlist ? 'fill-accent text-accent' : ''
                      }`}
                    />
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-3 text-center border-t border-border pt-4">
                  <div>
                    <p className="text-sm font-bold text-foreground">Free Shipping</p>
                    <p className="text-xs text-muted-foreground">On orders over ₵100</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">30-Day Returns</p>
                    <p className="text-xs text-muted-foreground">Easy returns policy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="border-t border-border bg-muted/20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Review Summary */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-bold text-foreground">Customer Reviews</h3>
              <div className="mb-4 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-foreground">
                  {product.rating}
                </span>
                <span className="text-muted-foreground">out of 5</span>
              </div>
              <div className="mb-4 flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-5 w-5 ${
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
              <p className="text-sm text-muted-foreground">
                Based on {product.reviewCount} verified purchases
              </p>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2">
              <h3 className="mb-6 text-xl font-bold text-foreground">
                Recent Reviews
              </h3>
              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              Related Products
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
