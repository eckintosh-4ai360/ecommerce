'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';
import { products } from '@/lib/mock-data';
import { filterProducts, sortProducts, SortOption } from '@/lib/product-utils';
import { ProductFilters } from '@/lib/types';
import { ProductCard } from '@/components/product-card';
import { ProductFiltersComponent } from '@/components/product-filters';
import { Button } from '@/components/ui/button';

function ShopContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ProductFilters>({
    categories: searchParams.get('category')
      ? [searchParams.get('category')!]
      : undefined,
  });
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [showFilters, setShowFilters] = useState(true);

  const filtered = filterProducts(products, filters);
  const sorted = sortProducts(filtered, sortBy);

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Shop All Products
          </h1>
          <p className="mt-2 text-muted-foreground">
            Browse our collection of {sorted.length} products
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Sidebar */}
            <aside className="hidden lg:block">
              <ProductFiltersComponent
                onFiltersChange={handleFiltersChange}
                currentFilters={filters}
              />
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Controls */}
              <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="text-sm text-muted-foreground">
                  Showing {sorted.length} product{sorted.length !== 1 ? 's' : ''}
                </div>

                <div className="flex gap-2">
                  {/* Mobile Filter Toggle */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                  >
                    Filters
                  </Button>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="appearance-none rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium text-foreground pr-8 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                    >
                      <option value="relevance">Relevance</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                      <option value="newest">Newest</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 transform pointer-events-none text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Mobile Filters */}
              {showFilters && (
                <div className="mb-6 rounded-lg border border-border bg-card p-4 lg:hidden">
                  <ProductFiltersComponent
                    onFiltersChange={handleFiltersChange}
                    currentFilters={filters}
                  />
                </div>
              )}

              {/* Products Grid */}
              {sorted.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sorted.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex h-96 items-center justify-center rounded-lg border border-border bg-muted/20">
                  <div className="text-center">
                    <h3 className="mb-2 text-lg font-bold text-foreground">
                      No products found
                    </h3>
                    <p className="text-muted-foreground">
                      Try adjusting your filters or search query
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
