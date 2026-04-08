'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, Clock, ArrowLeft, Share2, Heart } from 'lucide-react';
import { useState } from 'react';
import { blogPosts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);
  const [isLiked, setIsLiked] = useState(false);

  if (!post) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Post not found</h1>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2 mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
          
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-muted" />
              <div>
                <p className="font-medium text-foreground">{post.author.name}</p>
                <p className="text-xs">{post.author.bio}</p>
              </div>
            </div>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {post.readingTime} min read
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative h-96 w-full md:h-[32rem]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </section>

      {/* Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="prose prose-invert max-w-none space-y-6">
                {post.content.split('\n\n').map((paragraph, i) => {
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

                  return (
                    <p key={i} className="text-muted-foreground leading-7">
                      {paragraph}
                    </p>
                  );
                })}
              </article>

              {/* Tags */}
              <div className="mt-8 border-t border-border pt-8">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Button key={tag} variant="outline" size="sm">
                      #{tag}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 flex items-center justify-between border-t border-border pt-8">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsLiked(!isLiked)}
                    className={isLiked ? 'text-red-600' : ''}
                  >
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    {isLiked ? '1' : '0'}
                  </Button>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Author Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">About Author</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-20 w-20 rounded-full bg-muted" />
                  <div>
                    <p className="font-bold text-foreground">{post.author.name}</p>
                    <p className="text-sm text-muted-foreground">{post.author.bio}</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Follow
                  </Button>
                </CardContent>
              </Card>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Related Articles</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {relatedPosts.map(relPost => (
                      <Link
                        key={relPost.id}
                        href={`/blog/${relPost.slug}`}
                        className="block group"
                      >
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {relPost.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {relPost.readingTime} min read
                        </p>
                      </Link>
                    ))}
                  </CardContent>
                </Card>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-border bg-muted/30 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-muted-foreground mb-6">
            Get the latest fashion tips and trends delivered to your inbox.
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-md border border-input bg-background px-4 py-2 text-sm"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
