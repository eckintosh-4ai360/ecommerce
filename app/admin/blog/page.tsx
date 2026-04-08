'use client';

import { Plus, Edit2, Trash2, Eye, Search } from 'lucide-react';
import { blogPosts } from '@/lib/mock-data';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminBlog() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Blog Posts</h1>
            <p className="mt-2 text-muted-foreground">
              Manage your blog content
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Post
          </Button>
        </div>

        {/* Search */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts..."
              className="pl-10"
            />
          </div>
          <Button variant="outline">Filter</Button>
        </div>

        {/* Blog Posts Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Posts ({blogPosts.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-foreground">Title</th>
                    <th className="text-left py-3 px-4 font-medium text-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-foreground">Author</th>
                    <th className="text-left py-3 px-4 font-medium text-foreground">Published</th>
                    <th className="text-left py-3 px-4 font-medium text-foreground">Views</th>
                    <th className="text-left py-3 px-4 font-medium text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogPosts.map((post) => (
                    <tr key={post.id} className="border-b border-border hover:bg-muted/30">
                      <td className="py-4 px-4">
                        <div>
                          <p className="text-foreground font-medium">{post.title}</p>
                          <p className="text-xs text-muted-foreground">{post.slug}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{post.category}</td>
                      <td className="py-4 px-4 text-foreground">{post.author.name}</td>
                      <td className="py-4 px-4 text-muted-foreground text-sm">
                        {new Date(post.publishedAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 text-foreground">0</td>
                      <td className="py-4 px-4 flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing 1-{blogPosts.length} of {blogPosts.length} posts
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
