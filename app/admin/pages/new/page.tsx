'use client';

import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin-layout';
import { CMSPageEditor } from '@/components/cms-page-editor';
import { CMSPage } from '@/lib/types';

export default function NewPagePage() {
  const router = useRouter();

  const handleSave = (newPage: CMSPage) => {
    console.log('Creating new page:', newPage);
    router.push('/admin/pages');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <AdminLayout>
      <CMSPageEditor onSave={handleSave} onCancel={handleCancel} />
    </AdminLayout>
  );
}
