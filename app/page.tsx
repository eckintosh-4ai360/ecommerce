import { Metadata } from 'next';
import { HeroSection } from '@/components/hero-section';
import { CategoriesSection } from '@/components/categories-section';
import { FeaturedProducts } from '@/components/featured-products';
import { TestimonialsSection } from '@/components/testimonials-section';

export const metadata: Metadata = {
  title: 'Eckintosh - Premium Online Shopping',
  description: 'Discover thousands of quality products at unbeatable prices. Shop fashion, electronics, home goods, and beauty items with fast shipping and secure checkout.',
  openGraph: {
    title: 'Eckintosh - Premium Online Shopping',
    description: 'Discover thousands of quality products at unbeatable prices.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <TestimonialsSection />
    </div>
  );
}
