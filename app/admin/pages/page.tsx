'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit2, Trash2, Eye, Search, Filter, Copy, Share2 } from 'lucide-react';
import { cmsPages } from '@/lib/mock-data';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminPages() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredPages = cmsPages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          page.slug.includes(searchQuery);
    const matchesStatus = !statusFilter || (statusFilter === 'published' ? page.published : !page.published);
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">CMS Pages</h1>
            <p className="mt-2 text-muted-foreground">
              Create and manage your website pages
            </p>
          </div>
          <Link href="/admin/pages/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Page
            </Button>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search pages by title or slug..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>

        {/* Status Filter Badges */}
        <div className="flex gap-2">
          {['published', 'draft'].map(status => (
            <Badge
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setStatusFilter(statusFilter === status ? null : status)}
            >
              {status === 'published' ? 'Published' : 'Drafts'}
            </Badge>
          ))}
        </div>

        {/* Pages Table */}
        <Card>
          <CardHeader>
            <CardTitle>Pages ({filteredPages.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredPages.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No pages found matching your search.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Title</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">URL</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Created</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Updated</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPages.map((page) => (
                      <tr key={page.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td className="py-4 px-4">
                          <div>
                            <p className="text-foreground font-medium">{page.title}</p>
                            <p className="text-xs text-muted-foreground mt-1">{page.seoTitle}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Link href={`/pages/${page.slug}`} className="text-primary hover:underline font-mono text-sm">
                            /{page.slug}
                          </Link>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant={page.published ? 'default' : 'secondary'}>
                            {page.published ? 'Published' : 'Draft'}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">
                          {new Date(page.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">
                          {new Date(page.updatedAt).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4 flex gap-2">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Link href={`/admin/pages/${page.id}/edit`}>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
