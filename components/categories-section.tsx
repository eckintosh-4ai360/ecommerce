import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export function CategoriesSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Shop by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our wide selection of products across different categories
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
            >
              <div className="group relative overflow-hidden rounded-lg h-64 cursor-pointer">
                {/* Background Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>

                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center text-center p-6 transition-all group-hover:from-primary/30 group-hover:to-accent/30">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-background/80 group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl font-bold text-primary">
                      {category.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="group-hover:border-primary group-hover:text-primary"
                  >
                    Explore
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
