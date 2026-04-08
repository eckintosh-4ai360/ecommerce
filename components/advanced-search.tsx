'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { products, categories } from '@/lib/mock-data';

interface SearchResult {
  id: string;
  type: 'product' | 'category';
  name: string;
  description?: string;
  href: string;
}

export function AdvancedSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Wireless Headphones',
    'Summer Dresses',
    'Running Shoes',
  ]);

  const getSearchResults = (): SearchResult[] => {
    if (!query) return [];

    const queryLower = query.toLowerCase();
    const results: SearchResult[] = [];

    // Search products
    products
      .filter((p) => 
        p.name.toLowerCase().includes(queryLower) ||
        p.description.toLowerCase().includes(queryLower)
      )
      .slice(0, 5)
      .forEach((p) => {
        results.push({
          id: p.id,
          type: 'product',
          name: p.name,
          description: p.category,
          href: `/product/${p.id}`,
        });
      });

    // Search categories
    categories
      .filter((c) => c.name.toLowerCase().includes(queryLower))
      .slice(0, 3)
      .forEach((c) => {
        results.push({
          id: c.id,
          type: 'category',
          name: c.name,
          href: `/shop?category=${c.slug}`,
        });
      });

    return results;
  };

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      setRecentSearches([
        searchQuery,
        ...recentSearches.filter((s) => s !== searchQuery),
      ].slice(0, 5));
    }
  };

  const results = getSearchResults();
  const trendingSearches = ['Summer Collection', 'Electronic Gadgets', 'Fashion Trends'];

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search products, categories..."
          className="pl-10 pr-8"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50">
          {query ? (
            <>
              {results.length > 0 ? (
                <div className="divide-y divide-border">
                  {results.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      href={result.href}
                      onClick={() => handleSearch(query)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
                    >
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{result.name}</p>
                        {result.description && (
                          <p className="text-xs text-muted-foreground truncate">
                            {result.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-6 text-center">
                  <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
                </div>
              )}
            </>
          ) : (
            <div className="divide-y divide-border">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <p className="px-4 py-3 text-xs font-medium text-muted-foreground uppercase">
                    Recent
                  </p>
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => {
                        setQuery(search);
                        handleSearch(search);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                    >
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{search}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Trending Searches */}
              <div>
                <p className="px-4 py-3 text-xs font-medium text-muted-foreground uppercase">
                  Trending
                </p>
                {trendingSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => {
                      setQuery(search);
                      handleSearch(search);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                  >
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{search}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  );
}
