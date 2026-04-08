import { Product, ProductFilters } from './types';

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  return products.filter((product) => {
    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Filter by categories
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(product.category)) return false;
    }

    // Filter by price range
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (product.price < min || product.price > max) return false;
    }

    // Filter by rating
    if (filters.rating) {
      if (product.rating < filters.rating) return false;
    }

    // Filter by stock status
    if (filters.inStock !== undefined) {
      if (product.inStock !== filters.inStock) return false;
    }

    return true;
  });
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.reverse(); // Assuming last item is newest
    case 'relevance':
    default:
      return sorted;
  }
}

export function getPriceRange(products: Product[]): [number, number] {
  if (products.length === 0) return [0, 0];
  
  const prices = products.map((p) => p.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export function formatPrice(price: number, currency: string = '₵'): string {
  return `${currency}${price.toFixed(2)}`;
}

export function getProductsByCategory(products: Product[], category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, allProducts: Product[], limit: number = 4): Product[] {
  return allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export function calculateDiscount(originalPrice: number | undefined, currentPrice: number): number {
  if (!originalPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}
