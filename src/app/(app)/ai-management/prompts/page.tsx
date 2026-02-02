'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { prompts } from '@/lib/prompts-data';
import { teamMembers } from '@/lib/data';
import { PromptCard } from './_components/prompt-card';
import type { UserRole } from '@/lib/types';

// Mock current user
const currentUserRole: UserRole = 'Admin';

export default function PromptsPage() {
    
  const canManage = currentUserRole === 'Admin' || currentUserRole === 'Gestor de Projetos' || currentUserRole === 'Gestor de Obra';

  return (
    <>
      <PageHeader title="Prompts de IA" navId="ai-management">
        {canManage && (
            <Button>
                <PlusCircle className="mr-2" />
                Adicionar Prompt
            </Button>
        )}
      </PageHeader>
      
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {prompts.map(prompt => (
            <PromptCard key={prompt.id} prompt={prompt} currentUserRole={currentUserRole} />
        ))}
      </div>
    </>
  );
}
