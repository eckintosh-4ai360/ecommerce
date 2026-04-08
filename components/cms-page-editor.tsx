'use client';

import { useState } from 'react';
import { Save, X, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CMSPage } from '@/lib/types';

interface CMSPageEditorProps {
  page?: CMSPage;
  onSave?: (page: CMSPage) => void;
  onCancel?: () => void;
}

export function CMSPageEditor({ page, onSave, onCancel }: CMSPageEditorProps) {
  const [formData, setFormData] = useState<Partial<CMSPage>>(
    page || {
      title: '',
      slug: '',
      content: '',
      seoTitle: '',
      seoDescription: '',
      seoKeywords: [],
      published: false,
    }
  );
  const [keywords, setKeywords] = useState((page?.seoKeywords || []).join(', '));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePublish = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, published: e.target.checked }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        ...formData,
        seoKeywords: keywords.split(',').map(k => k.trim()).filter(Boolean),
      } as CMSPage);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{page ? 'Edit Page' : 'New Page'}</h1>
          <p className="text-muted-foreground mt-1">
            {page ? 'Update your page content and settings' : 'Create a new CMS page'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Page
          </Button>
        </div>
      </div>

      {/* Content Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Page Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Page Title</label>
                <Input
                  name="title"
                  placeholder="e.g., About Us"
                  value={formData.title || ''}
                  onChange={handleChange}
                />
                <p className="text-xs text-muted-foreground mt-1">This is the main title of your page</p>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Slug</label>
                <Input
                  name="slug"
                  placeholder="e.g., about-us"
                  value={formData.slug || ''}
                  onChange={handleChange}
                />
                <p className="text-xs text-muted-foreground mt-1">URL-friendly version of the title</p>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Content</label>
                <textarea
                  name="content"
                  placeholder="Write your page content here..."
                  value={formData.content || ''}
                  onChange={handleChange}
                  rows={12}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* SEO Settings */}
          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Meta Title</label>
                <Input
                  name="seoTitle"
                  placeholder="Page title for search engines (50-60 characters)"
                  value={formData.seoTitle || ''}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Meta Description</label>
                <textarea
                  name="seoDescription"
                  placeholder="Brief description for search engines (150-160 characters)"
                  value={formData.seoDescription || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Keywords</label>
                <Input
                  placeholder="Separate keywords with commas"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Publish</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published || false}
                  onChange={handlePublish}
                  className="h-4 w-4 rounded border-border"
                />
                <label htmlFor="published" className="text-sm font-medium text-foreground cursor-pointer">
                  Publish this page
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                {formData.published ? 'This page is visible to visitors' : 'This page is in draft mode'}
              </p>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">{formData.title || 'Page Title'}</p>
                <p className="text-xs mb-3">
                  {formData.seoDescription || 'Meta description will appear here'}
                </p>
                <p className="text-xs text-primary">
                  {`Eckintosh.com/pages/${formData.slug || 'slug'}`}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Info Box */}
          <Card>
            <CardHeader>
              <CardTitle>Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li>• Keep your title under 60 characters</li>
                <li>• Write meta descriptions under 160 characters</li>
                <li>• Use descriptive, keyword-rich slugs</li>
                <li>• Format your content for readability</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
