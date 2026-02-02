'use client';

import * as React from 'react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Prompt } from '@/lib/types';
import { Terminal } from 'lucide-react';

interface PromptCardProps {
  prompt: Prompt;
  onSelect: (prompt: Prompt) => void;
}

export function PromptCard({ prompt, onSelect }: PromptCardProps) {
  return (
    <Card 
      className="flex flex-col cursor-pointer hover:border-primary/50 transition-colors"
      onClick={() => onSelect(prompt)}
    >
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Terminal className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>{prompt.title}</CardTitle>
        </div>
        <CardDescription>{prompt.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
