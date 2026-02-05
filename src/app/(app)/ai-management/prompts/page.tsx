'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { prompts as initialPrompts } from '@/lib/prompts-data';
import { PromptCard } from './_components/prompt-card';
import type { Prompt, UserRole } from '@/lib/types';
import { PromptDetailsDialog } from './_components/prompt-details-dialog';
import { EditPromptDialog } from './_components/edit-prompt-dialog';
import { useToast } from '@/hooks/use-toast';

// Mock current user
const currentUserRole: UserRole = 'Admin';

export default function PromptsPage() {
  const { toast } = useToast();
  const [prompts, setPrompts] = React.useState<Prompt[]>(initialPrompts);
  const [selectedPrompt, setSelectedPrompt] = React.useState<Prompt | null>(null);
  const [promptToEdit, setPromptToEdit] = React.useState<Prompt | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    
  const canManage = currentUserRole === 'Admin' || currentUserRole === 'Gestor de Projetos' || currentUserRole === 'Gestor de Obra';

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedPrompts = localStorage.getItem('promptsData');
      if (storedPrompts) {
        setPrompts(JSON.parse(storedPrompts));
      }
    } catch (e) {
      console.error("Failed to load prompts from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('promptsData', JSON.stringify(prompts));
    } catch (e) {
      console.error("Failed to save prompts to localStorage", e);
    }
  }, [prompts]);

  const handleOpenEditDialog = (prompt: Prompt | null = null) => {
    setPromptToEdit(prompt);
    setIsEditDialogOpen(true);
    // Close details dialog if it's open for the same prompt
    if (selectedPrompt && prompt && selectedPrompt.id === prompt.id) {
        setSelectedPrompt(null);
    }
  };

  const handleSavePrompt = (prompt: Prompt) => {
    setPrompts(prev => {
      const exists = prev.some(p => p.id === prompt.id);
      if (exists) {
        return prev.map(p => (p.id === prompt.id ? prompt : p));
      }
      return [prompt, ...prev];
    });
    toast({
      title: promptToEdit ? 'Instrução Atualizada' : 'Instrução Adicionada',
      description: `A instrução "${prompt.title}" foi salva com sucesso.`,
    });
  };

  const handleDeletePrompt = (promptId: string) => {
    setPrompts(prev => prev.filter(p => p.id !== promptId));
    toast({
        title: 'Instrução Excluída',
        description: 'A instrução de trabalho foi removida com sucesso.',
    });
    // Close details dialog if it was open for the deleted prompt
    if (selectedPrompt && selectedPrompt.id === promptId) {
        setSelectedPrompt(null);
    }
  };

  return (
    <>
      <PageHeader title="Instruções de Trabalho (Prompts)" navId="ai-management">
        {canManage && (
            <Button onClick={() => handleOpenEditDialog()}>
                <PlusCircle className="mr-2" />
                Adicionar Instrução
            </Button>
        )}
      </PageHeader>
      
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {prompts.map(prompt => (
            <PromptCard key={prompt.id} prompt={prompt} onSelect={setSelectedPrompt} />
        ))}
      </div>

      <PromptDetailsDialog
        open={!!selectedPrompt}
        onOpenChange={(open) => !open && setSelectedPrompt(null)}
        prompt={selectedPrompt}
        currentUserRole={currentUserRole}
        onEdit={handleOpenEditDialog}
        onDelete={handleDeletePrompt}
      />

      <EditPromptDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        prompt={promptToEdit}
        onSave={handleSavePrompt}
      />
    </>
  );
}
