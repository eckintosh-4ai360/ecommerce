import { Product, Category, Review } from './types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Clothing, shoes, and accessories',
    image: '/images/category-fashion.jpg',
  },
  {
    id: '2',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Phones, laptops, and gadgets',
    image: '/images/category-electronics.jpg',
  },
  {
    id: '3',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Furniture, decor, and household items',
    image: '/images/category-home.jpg',
  },
  {
    id: '4',
    name: 'Beauty',
    slug: 'beauty',
    description: 'Skincare, makeup, and wellness',
    image: '/images/category-beauty.jpg',
  },
];

const reviews: Review[] = [
  {
    id: '1',
    author: 'Kwame A.',
    rating: 5,
    title: 'Excellent quality!',
    content: 'The product exceeded my expectations. Highly recommend!',
    date: '2024-03-15',
    verified: true,
  },
  {
    id: '2',
    author: 'Ama B.',
    rating: 4,
    title: 'Very good value',
    content: 'Great product at a fair price. Fast delivery too.',
    date: '2024-03-10',
    verified: true,
  },
  {
    id: '3',
    author: 'Kofi D.',
    rating: 5,
    title: 'Perfect fit',
    content: 'Exactly as described. Will buy again!',
    date: '2024-03-05',
    verified: true,
  },
];

export const products: Product[] = [
  {
    id: 'prod-f001',
    name: 'Pro Wireless Gaming Headset',
    description: 'Immersive surround sound headset with noise-cancelling mic and ultra-comfortable over-ear cushions. Perfect for gaming and calls.',
    price: 119.99,
    originalPrice: 179.99,
    category: 'electronics',
    image: '/images/headset.jpg',
    images: ['/images/headset.jpg'],
    rating: 5.0,
    reviewCount: 512,
    inStock: true,
    sku: 'WGH-F001-BLK',
    specifications: {
      driver: '50mm',
      frequency: '20Hz - 20kHz',
      connectivity: 'Wireless 2.4GHz + Bluetooth 5.0',
      batteryLife: '30 hours',
      weight: '290g',
    },
    reviews: reviews,
  },
  {
    id: 'prod-f002',
    name: 'Portable Power Bank 20000mAh',
    description: 'Slim, high-capacity power bank with 65W fast charging support. Charges laptops, phones, and tablets simultaneously.',
    price: 59.99,
    originalPrice: 89.99,
    category: 'electronics',
    image: '/images/Portable%20Power%20Bank%20for%20Mobile.jfif',
    images: ['/images/Portable%20Power%20Bank%20for%20Mobile.jfif'],
    rating: 5.0,
    reviewCount: 389,
    inStock: true,
    sku: 'PB-F002-20K',
    specifications: {
      capacity: '20000mAh',
      output: '65W USB-C PD',
      ports: 'USB-C × 2, USB-A × 2',
      weight: '380g',
      compatibility: 'Universal',
    },
    reviews: reviews,
  },
  {
    id: 'prod-f003',
    name: 'Bluetooth RGB Mini Speaker',
    description: 'Compact 360° surround sound speaker with vibrant RGB lighting, waterproof build, and deep bass — ideal for outdoor adventures.',
    price: 49.99,
    originalPrice: 74.99,
    category: 'electronics',
    image: '/images/LENRUE%20Bluetooth%20Speaker%20Mini%20Portable%20Wireless%20Outdoor%20Speaker%20with%20RGB%20Lights%20360%C2%B0%20Surround___.jfif',
    images: ['/images/LENRUE%20Bluetooth%20Speaker%20Mini%20Portable%20Wireless%20Outdoor%20Speaker%20with%20RGB%20Lights%20360%C2%B0%20Surround___.jfif'],
    rating: 5.0,
    reviewCount: 274,
    inStock: true,
    sku: 'SPK-F003-RGB',
    specifications: {
      power: '10W',
      waterproof: 'IPX6',
      batteryLife: '12 hours',
      connectivity: 'Bluetooth 5.3',
      lighting: 'RGB multicolor',
    },
    reviews: reviews,
  },
  {
    id: 'prod-f004',
    name: 'Telescopic Steam Press Stand',
    description: 'Professional-grade, height-adjustable iron press stand with heat-resistant surface. Makes steaming garments faster and easier.',
    price: 44.99,
    originalPrice: 69.99,
    category: 'home-living',
    image: '/images/Speedy%20Press%20Steam%20Press%20Stand%20-%20Steam%20Press%20Telescopic%20Iron%20Stand%20for%20Speedy%20Press%20Compact%2022_%20Iron%20Press%20%E2%80%93%20Makes%20Steaming%20Garments%20Quicker%20%26%20Easier.jfif',
    images: ['/images/Speedy%20Press%20Steam%20Press%20Stand%20-%20Steam%20Press%20Telescopic%20Iron%20Stand%20for%20Speedy%20Press%20Compact%2022_%20Iron%20Press%20%E2%80%93%20Makes%20Steaming%20Garments%20Quicker%20%26%20Easier.jfif'],
    rating: 5.0,
    reviewCount: 198,
    inStock: true,
    sku: 'SPS-F004-TEL',
    specifications: {
      height: 'Adjustable 80–120 cm',
      surface: 'Heat-resistant padded',
      material: 'Steel frame',
      maxLoad: '5 kg',
      compatibility: 'All steam press models',
    },
    reviews: reviews,
  },
  {
    id: 'prod-001',
    name: 'Premium Leather Messenger Bag',
    description: 'Stylish and durable messenger bag perfect for work and travel. Made from genuine leather.',
    price: 249.99,
    originalPrice: 349.99,
    category: 'fashion',
    image: '/images/products/messenger-bag.jpg',
    images: [
      '/images/products/messenger-bag.jpg',
      '/images/products/messenger-bag-2.jpg',
      '/images/products/messenger-bag-3.jpg',
    ],
    rating: 4.8,
    reviewCount: 127,
    inStock: true,
    sku: 'MB-001-BLK',
    specifications: {
      material: 'Genuine Leather',
      color: 'Black',
      dimensions: '42 x 30 x 12 cm',
      weight: '1.2 kg',
      warranty: '2 years',
    },
    reviews: reviews,
  },
  {
    id: 'prod-002',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium audio experience with active noise cancellation and 30-hour battery life.',
    price: 199.99,
    originalPrice: 279.99,
    category: 'electronics',
    image: '/images/products/headphones.jpg',
    images: [
      '/images/products/headphones.jpg',
      '/images/products/headphones-2.jpg',
      '/images/products/headphones-3.jpg',
    ],
    rating: 4.7,
    reviewCount: 342,
    inStock: true,
    sku: 'HP-002-SLV',
    specifications: {
      driver: '40mm',
      frequency: '20Hz - 20kHz',
      impedance: '32Ω',
      batteryLife: '30 hours',
      connectivity: 'Bluetooth 5.3',
    },
    reviews: reviews,
  },
  {
    id: 'prod-003',
    name: 'Minimalist Desk Lamp',
    description: 'Energy-efficient LED desk lamp with adjustable brightness and color temperature.',
    price: 59.99,
    originalPrice: 79.99,
    category: 'home-living',
    image: '/images/products/desk-lamp.jpg',
    images: [
      '/images/products/desk-lamp.jpg',
      '/images/products/desk-lamp-2.jpg',
      '/images/products/desk-lamp-3.jpg',
    ],
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
    sku: 'DL-003-WHT',
    specifications: {
      power: '10W LED',
      brightness: '0-100%',
      colorTemp: '3000K - 6000K',
      material: 'Aluminum',
      baseSize: '20 x 20 cm',
    },
    reviews: reviews,
  },
  {
    id: 'prod-004',
    name: 'Luxury Face Serum',
    description: 'Anti-aging serum with hyaluronic acid and vitamin C for radiant skin.',
    price: 79.99,
    originalPrice: 119.99,
    category: 'beauty',
    image: '/images/products/face-serum.jpg',
    images: [
      '/images/products/face-serum.jpg',
      '/images/products/face-serum-2.jpg',
      '/images/products/face-serum-3.jpg',
    ],
    rating: 4.9,
    reviewCount: 218,
    inStock: true,
    sku: 'FS-004-30ML',
    specifications: {
      size: '30ml',
      ingredients: 'Hyaluronic Acid, Vitamin C, Peptides',
      skinType: 'All skin types',
      usage: '2-3 drops daily',
      certifications: 'Cruelty-free, Vegan',
    },
    reviews: reviews,
  },
  {
    id: 'prod-005',
    name: 'Cotton Blend T-Shirt Pack',
    description: 'Set of 3 comfortable and versatile t-shirts. Perfect for everyday wear.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'fashion',
    image: '/images/products/tshirt.jpg',
    images: [
      '/images/products/tshirt.jpg',
      '/images/products/tshirt-2.jpg',
      '/images/products/tshirt-3.jpg',
    ],
    rating: 4.5,
    reviewCount: 156,
    inStock: true,
    sku: 'TS-005-3PKS',
    specifications: {
      material: '100% Cotton Blend',
      colors: 'White, Gray, Navy',
      sizes: 'XS - 3XL',
      care: 'Machine wash cold',
      quantity: '3 pieces',
    },
    reviews: reviews,
  },
  {
    id: 'prod-006',
    name: '4K Smart TV 55"',
    description: 'Ultra HD smart television with built-in streaming apps and HDR support.',
    price: 599.99,
    originalPrice: 799.99,
    category: 'electronics',
    image: '/images/products/tv.jpg',
    images: [
      '/images/products/tv.jpg',
      '/images/products/tv-2.jpg',
      '/images/products/tv-3.jpg',
    ],
    rating: 4.7,
    reviewCount: 267,
    inStock: false,
    sku: 'TV-006-55IN',
    specifications: {
      resolution: '3840 x 2160 (4K)',
      refreshRate: '60Hz',
      brightness: '500 nits',
      panelType: 'IPS LED',
      connectivity: 'WiFi 6, Ethernet, HDMI x3',
    },
    reviews: reviews,
  },
  {
    id: 'prod-007',
    name: 'Organic Coffee Beans 500g',
    description: 'Single-origin, fair-trade coffee beans with rich and complex flavor profile.',
    price: 24.99,
    originalPrice: 34.99,
    category: 'home-living',
    image: '/images/products/coffee.jpg',
    images: [
      '/images/products/coffee.jpg',
      '/images/products/coffee-2.jpg',
      '/images/products/coffee-3.jpg',
    ],
    rating: 4.8,
    reviewCount: 432,
    inStock: true,
    sku: 'CF-007-500G',
    specifications: {
      origin: 'Ethiopia, Yirgacheffe',
      roast: 'Medium Roast',
      weight: '500g',
      certification: 'Organic, Fair-Trade',
      notes: 'Floral, Berry, Chocolate',
    },
    reviews: reviews,
  },
  {
    id: 'prod-008',
    name: 'Ceramic Non-Stick Cookware Set',
    description: '7-piece cookware set with ceramic coating and ergonomic handles.',
    price: 129.99,
    originalPrice: 179.99,
    category: 'home-living',
    image: '/images/products/cookware.jpg',
    images: [
      '/images/products/cookware.jpg',
      '/images/products/cookware-2.jpg',
      '/images/products/cookware-3.jpg',
    ],
    rating: 4.6,
    reviewCount: 194,
    inStock: true,
    sku: 'CW-008-7PC',
    specifications: {
      pieces: '7',
      material: 'Aluminum with Ceramic Coating',
      compatibility: 'Gas, Electric, Induction',
      handles: 'Heat-resistant Silicone',
      warranty: '5 years',
    },
    reviews: reviews,
  },
  {
    id: 'prod-009',
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof speaker with deep bass and 12-hour battery. Perfect for parties and outdoor use.',
    price: 89.99,
    originalPrice: 129.99,
    category: 'electronics',
    image: '/images/products/speaker.jpg',
    images: [
      '/images/products/speaker.jpg',
      '/images/products/speaker-2.jpg',
      '/images/products/speaker-3.jpg',
    ],
    rating: 4.5,
    reviewCount: 301,
    inStock: true,
    sku: 'SP-009-BLU',
    specifications: {
      power: '30W',
      waterproof: 'IPX7',
      batteryLife: '12 hours',
      connectivity: 'Bluetooth 5.0, AUX',
      colors: 'Black, Blue, Red',
    },
    reviews: reviews,
  },
  {
    id: 'prod-010',
    name: 'Bamboo Cutting Board Set',
    description: 'Eco-friendly cutting boards made from sustainable bamboo. Set of 2 with storage tray.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'home-living',
    image: '/images/products/cutting-board.jpg',
    images: [
      '/images/products/cutting-board.jpg',
      '/images/products/cutting-board-2.jpg',
      '/images/products/cutting-board-3.jpg',
    ],
    rating: 4.7,
    reviewCount: 123,
    inStock: true,
    sku: 'CB-010-2PC',
    specifications: {
      material: 'Bamboo',
      pieces: '2 boards + tray',
      sizes: 'Large, Medium',
      eco: 'Sustainable, Eco-friendly',
      care: 'Hand wash only',
    },
    reviews: reviews,
  },
  {
    id: 'prod-011',
    name: 'Fitness Tracking Watch',
    description: 'Advanced smartwatch with heart rate monitor, sleep tracking, and 7-day battery life.',
    price: 149.99,
    originalPrice: 199.99,
    category: 'electronics',
    image: '/images/products/smartwatch.jpg',
    images: [
      '/images/products/smartwatch.jpg',
      '/images/products/smartwatch-2.jpg',
      '/images/products/smartwatch-3.jpg',
    ],
    rating: 4.8,
    reviewCount: 289,
    inStock: true,
    sku: 'SW-011-BLK',
    specifications: {
      display: '1.4" AMOLED',
      battery: '7 days',
      waterproof: '5ATM',
      sensors: 'Heart Rate, SpO2, Temperature',
      connectivity: 'Bluetooth 5.0, WiFi',
    },
    reviews: reviews,
  },
  {
    id: 'prod-012',
    name: 'Premium Bath Towel Set',
    description: 'Luxurious Egyptian cotton towels. Set of 4 with premium finish.',
    price: 79.99,
    originalPrice: 119.99,
    category: 'home-living',
    image: '/images/products/towels.jpg',
    images: [
      '/images/products/towels.jpg',
      '/images/products/towels-2.jpg',
      '/images/products/towels-3.jpg',
    ],
    rating: 4.9,
    reviewCount: 167,
    inStock: true,
    sku: 'TW-012-4PC',
    specifications: {
      material: 'Egyptian Cotton',
      gsm: '500',
      pieces: '4',
      colors: 'White, Gray, Navy, Charcoal',
      care: 'Machine wash 40°C',
    },
    reviews: reviews,
  },
];

export const testimonials = [
  {
    id: '1',
    author: 'Akosua',
    location: 'Accra',
    text: 'Eckintosh has revolutionized my online shopping experience. Great quality, fast delivery!',
    rating: 5,
  },
  {
    id: '2',
    author: 'Yaw',
    location: 'Kumasi',
    text: 'Best prices I have found online. The customer service is incredibly helpful.',
    rating: 5,
  },
  {
    id: '3',
    author: 'Aba',
    location: 'Takoradi',
    text: 'Love the variety of products and the easy checkout process.',
    rating: 4,
  },
];

export function getPriceRange(productList: Product[]): [number, number] {
  if (productList.length === 0) return [0, 1000];
  
  const prices = productList.map(p => p.price);
  const minPrice = Math.floor(Math.min(...prices));
  const maxPrice = Math.ceil(Math.max(...prices));
  
  return [minPrice, maxPrice];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Ultimate Guide to Sustainable Fashion',
    slug: 'ultimate-guide-sustainable-fashion',
    excerpt: 'Discover how to build an eco-friendly wardrobe that looks amazing and helps the planet.',
    content: `# The Ultimate Guide to Sustainable Fashion\n\nSustainable fashion is more than just a trend—it's a lifestyle choice that benefits both you and the environment. In this comprehensive guide, we'll explore everything you need to know about building an eco-friendly wardrobe.\n\n## Why Sustainable Fashion Matters\n\nThe fashion industry is one of the largest polluters globally. By choosing sustainable options, you can reduce your carbon footprint and support ethical practices.\n\n## Tips for Building a Sustainable Wardrobe\n\n1. Invest in quality pieces that last\n2. Choose natural and organic materials\n3. Support ethical brands\n4. Participate in clothing swaps\n5. Care for your clothes properly`,
    coverImage: '/blog/sustainable-fashion.jpg',
    author: {
      name: 'Ama Osei',
      image: '/authors/ama-osei.jpg',
      bio: 'Fashion enthusiast and sustainability advocate based in Accra.',
    },
    category: 'Fashion',
    tags: ['sustainable', 'fashion', 'eco-friendly', 'lifestyle'],
    publishedAt: new Date(2024, 2, 15).toISOString(),
    updatedAt: new Date(2024, 2, 15).toISOString(),
    featured: true,
    readingTime: 8,
  },
  {
    id: '2',
    title: 'Spring Fashion Trends 2024',
    slug: 'spring-fashion-trends-2024',
    excerpt: 'Explore the hottest fashion trends for spring 2024 and how to style them.',
    content: `# Spring Fashion Trends 2024\n\nSpring is here, and with it comes fresh fashion inspiration. Let's dive into the trends that will dominate the season.\n\n## Vibrant Colors\n\nBold, vibrant colors are taking center stage this spring. Think coral, emerald, and sunny yellow.\n\n## Maximalist Style\n\nLess is out, more is in. Mix patterns, layer textures, and don't be afraid of bold statements.`,
    coverImage: '/blog/spring-trends.jpg',
    author: {
      name: 'Kwame Mensah',
      image: '/authors/kwame-mensah.jpg',
      bio: 'Style influencer and fashion blogger.',
    },
    category: 'Trends',
    tags: ['spring', 'trends', 'fashion', '2024'],
    publishedAt: new Date(2024, 2, 10).toISOString(),
    updatedAt: new Date(2024, 2, 10).toISOString(),
    featured: true,
    readingTime: 6,
  },
  {
    id: '3',
    title: 'How to Care for Your Clothing',
    slug: 'how-to-care-for-clothing',
    excerpt: 'Learn simple tips to extend the life of your favorite clothes.',
    content: `# How to Care for Your Clothing\n\nProper care can significantly extend the life of your clothes. Here are essential tips.\n\n## Washing Tips\n\n- Wash in cold water\n- Use gentle detergents\n- Turn clothes inside out\n- Avoid over-washing`,
    coverImage: '/blog/clothing-care.jpg',
    author: {
      name: 'Aba Mensah',
      image: '/authors/aba-mensah.jpg',
      bio: 'Fashion expert and lifestyle writer.',
    },
    category: 'Tips',
    tags: ['care', 'clothing', 'tips', 'lifestyle'],
    publishedAt: new Date(2024, 1, 28).toISOString(),
    updatedAt: new Date(2024, 1, 28).toISOString(),
    featured: false,
    readingTime: 5,
  },
];

export const cmsPages: CMSPage[] = [
  {
    id: '1',
    slug: 'about-us',
    title: 'About Us',
    content: `# About Eckintosh

Eckintosh is a premium online retailer dedicated to bringing you the finest selection of fashion, electronics, and lifestyle products.

## Our Mission

We're committed to providing exceptional quality, outstanding customer service, and affordable prices.

## Our Values

- Quality: We only stock the best products
- Trust: Transparency in all our dealings
- Innovation: Always improving our services
- Sustainability: Caring for the environment`,
    seoTitle: 'About Eckintosh - Premium Online Shopping',
    seoDescription: 'Learn about Eckintosh, your trusted online retailer for quality fashion and lifestyle products.',
    seoKeywords: ['about', 'Eckintosh', 'online shopping', 'retailer'],
    published: true,
    createdAt: new Date(2024, 0, 1).toISOString(),
    updatedAt: new Date(2024, 0, 1).toISOString(),
  },
  {
    id: '2',
    slug: 'shipping-policy',
    title: 'Shipping & Delivery Policy',
    content: `# Shipping & Delivery

## Shipping Rates

We offer free shipping on orders over ₵500. Standard shipping is ₵25.

## Delivery Times

- Standard Delivery: 3-5 business days
- Express Delivery: 1-2 business days

## Tracking

All orders include tracking information sent to your email.`,
    seoTitle: 'Shipping & Delivery - Eckintosh',
    seoDescription: 'Learn about our shipping rates, delivery times, and tracking information.',
    seoKeywords: ['shipping', 'delivery', 'rates', 'tracking'],
    published: true,
    createdAt: new Date(2024, 0, 1).toISOString(),
    updatedAt: new Date(2024, 0, 1).toISOString(),
  },
  {
    id: '3',
    slug: 'return-policy',
    title: 'Returns & Refunds',
    content: `# Returns & Refunds Policy

## 30-Day Return Policy

We offer a 30-day return policy on most items. Products must be in original condition.

## Refund Process

1. Initiate a return request
2. Ship the item back to us
3. We'll refund within 5-7 business days

## Non-Returnable Items

- Underwear and intimate apparel
- Final sale items
- Digital products`,
    seoTitle: 'Returns & Refunds - Eckintosh',
    seoDescription: 'Our 30-day return policy and refund process explained.',
    seoKeywords: ['returns', 'refunds', 'policy', '30-day'],
    published: true,
    createdAt: new Date(2024, 0, 1).toISOString(),
    updatedAt: new Date(2024, 0, 1).toISOString(),
  },
];

export type { BlogPost, CMSPage } from '../types';
