'use client';

import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { cmsPages } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

interface CMSPageProps {
  params: {
    slug: string;
  };
}

export default function CMSPageComponent({ params }: CMSPageProps) {
  const page = cmsPages.find(p => p.slug === params.slug);

  if (!page) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Page not found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            {page.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Last updated: {new Date(page.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <article className="prose prose-invert max-w-none space-y-6">
            {page.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('#')) {
                const level = paragraph.match(/^#+/)[0].length;
                const text = paragraph.replace(/^#+\s/, '');
                const headingClass = {
                  1: 'text-3xl font-bold',
                  2: 'text-2xl font-bold',
                  3: 'text-xl font-bold',
                }[level] || 'text-lg font-bold';
                return (
                  <h2 key={i} className={`${headingClass} text-foreground mt-6 mb-4`}>
                    {text}
                  </h2>
                );
              }

              if (paragraph.startsWith('-')) {
                const items = paragraph.split('\n').filter(l => l.startsWith('-'));
                return (
                  <ul key={i} className="list-disc list-inside space-y-2 text-muted-foreground">
                    {items.map((item, j) => (
                      <li key={j} className="text-muted-foreground">
                        {item.replace(/^-\s/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }

              if (/^\d+\./.test(paragraph)) {
                const items = paragraph.split('\n').filter(l => /^\d+\./.test(l));
                return (
                  <ol key={i} className="list-decimal list-inside space-y-2 text-muted-foreground">
                    {items.map((item, j) => (
                      <li key={j} className="text-muted-foreground">
                        {item.replace(/^\d+\.\s/, '')}
                      </li>
                    ))}
                  </ol>
                );
              }

              return (
                <p key={i} className="text-muted-foreground leading-7">
                  {paragraph}
                </p>
              );
            })}
          </article>

          {/* Related Links */}
          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Related Pages</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {cmsPages
                .filter(p => p.id !== page.id && p.published)
                .slice(0, 4)
                .map(relPage => (
                  <Link key={relPage.id} href={`/pages/${relPage.slug}`}>
                    <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <h3 className="font-medium text-foreground mb-2">
                        {relPage.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {relPage.content.substring(0, 100)}...
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
