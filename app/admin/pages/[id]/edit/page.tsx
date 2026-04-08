'use client';

import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin-layout';
import { CMSPageEditor } from '@/components/cms-page-editor';
import { cmsPages } from '@/lib/mock-data';
import { CMSPage } from '@/lib/types';

interface PageEditProps {
  params: {
    id: string;
  };
}

export default function PageEditPage({ params }: PageEditProps) {
  const router = useRouter();
  const page = cmsPages.find(p => p.id === params.id);

  const handleSave = (updatedPage: CMSPage) => {
    console.log('Saving page:', updatedPage);
    router.push('/admin/pages');
  };

  const handleCancel = () => {
    router.back();
  };

  if (!page) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
          <p className="text-muted-foreground mt-2">The page you're looking for doesn't exist.</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <CMSPageEditor page={page} onSave={handleSave} onCancel={handleCancel} />
    </AdminLayout>
  );
}
