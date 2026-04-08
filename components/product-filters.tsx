'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProductFilters } from '@/lib/types';
import { getPriceRange, products } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

interface ProductFiltersComponentProps {
  onFiltersChange: (filters: ProductFilters) => void;
  currentFilters: ProductFilters;
}

export function ProductFiltersComponent({
  onFiltersChange,
  currentFilters,
}: ProductFiltersComponentProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'category',
    'price',
  ]);

  const categories = [
    { id: 'fashion', name: 'Fashion' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'home-living', name: 'Home & Living' },
    { id: 'beauty', name: 'Beauty' },
  ];

  const priceRange = getPriceRange(products);
  const [minPrice, setMinPrice] = useState(currentFilters.priceRange?.[0] || 0);
  const [maxPrice, setMaxPrice] = useState(
    currentFilters.priceRange?.[1] || priceRange[1]
  );

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = currentFilters.categories?.includes(categoryId)
      ? currentFilters.categories.filter((c) => c !== categoryId)
      : [...(currentFilters.categories || []), categoryId];

    onFiltersChange({
      ...currentFilters,
      categories: newCategories.length > 0 ? newCategories : undefined,
    });
  };

  const handlePriceChange = () => {
    onFiltersChange({
      ...currentFilters,
      priceRange: [minPrice, maxPrice],
    });
  };

  const handleStockChange = () => {
    onFiltersChange({
      ...currentFilters,
      inStock: currentFilters.inStock ? undefined : true,
    });
  };

  const resetFilters = () => {
    setMinPrice(0);
    setMaxPrice(priceRange[1]);
    onFiltersChange({});
  };

  return (
    <div className="space-y-4">
      {/* Reset Button */}
      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={resetFilters}
      >
        Reset Filters
      </Button>

      {/* Categories */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('category')}
          className="flex w-full items-center justify-between py-2 font-bold text-foreground hover:text-primary"
        >
          Categories
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              expandedSections.includes('category') ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.includes('category') && (
          <div className="space-y-2 pt-3">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={currentFilters.categories?.includes(category.id) || false}
                  onChange={() => handleCategoryChange(category.id)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                <span className="text-sm text-foreground">{category.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex w-full items-center justify-between py-2 font-bold text-foreground hover:text-primary"
        >
          Price Range
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              expandedSections.includes('price') ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.includes('price') && (
          <div className="space-y-4 pt-3">
            <div className="space-y-2">
              <label className="text-sm text-foreground">
                Min: ₵{minPrice.toFixed(2)}
              </label>
              <input
                type="range"
                min={priceRange[0]}
                max={priceRange[1]}
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                onMouseUp={handlePriceChange}
                onTouchEnd={handlePriceChange}
                className="w-full accent-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-foreground">
                Max: ₵{maxPrice.toFixed(2)}
              </label>
              <input
                type="range"
                min={priceRange[0]}
                max={priceRange[1]}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                onMouseUp={handlePriceChange}
                onTouchEnd={handlePriceChange}
                className="w-full accent-primary"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stock Status */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('stock')}
          className="flex w-full items-center justify-between py-2 font-bold text-foreground hover:text-primary"
        >
          Stock Status
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              expandedSections.includes('stock') ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.includes('stock') && (
          <div className="space-y-2 pt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={currentFilters.inStock || false}
                onChange={handleStockChange}
                className="h-4 w-4 rounded border-input accent-primary"
              />
              <span className="text-sm text-foreground">In Stock Only</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
