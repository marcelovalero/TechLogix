'use client';

import { PageHeader } from '@/components/page-header';
import { ChecklistView } from './_components/checklist-view';
import { checklists, disciplines } from '@/lib/data';

export default function ChecklistsPage() {
  return (
    <>
      <PageHeader title="Checklists" navId="checklists" />
      <ChecklistView initialChecklists={checklists} disciplines={disciplines} />
    </>
  );
}
