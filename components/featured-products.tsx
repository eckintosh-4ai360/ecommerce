import Link from 'next/link';
import { products } from '@/lib/mock-data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';

export function FeaturedProducts() {
  // Get top rated products
  const featured = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-muted/20" id="featured">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Discover our most popular and highly-rated products
            </p>
          </div>
          <Link href="/shop">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
