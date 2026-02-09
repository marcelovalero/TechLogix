'use client';

import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, AlertCircle, ListFilter } from "lucide-react";
import type { LogbookFilter } from '@/app/(app)/minutes/page';

interface TaskFiltersProps {
    currentFilter: LogbookFilter, 
    setFilter: (f: LogbookFilter) => void
}

export function TaskFilters({ currentFilter, setFilter }: TaskFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4 p-2 bg-muted/50 rounded-lg border">
      <Button 
        variant={currentFilter === 'pendentes' ? 'default' : 'ghost'} 
        onClick={() => setFilter('pendentes')}
        className="flex gap-2"
      >
        <Clock size={16} /> Em Aberto
      </Button>

      <Button 
        variant={currentFilter === 'atrasadas' ? 'default' : 'ghost'} 
        onClick={() => setFilter('atrasadas')}
        className="flex gap-2"
      >
        <AlertCircle size={16} /> Atrasadas
      </Button>

      <Button 
        variant={currentFilter === 'concluidas' ? 'default' : 'ghost'} 
        onClick={() => setFilter('concluidas')}
        className="flex gap-2"
      >
        <CheckCircle2 size={16} /> Concluídas
      </Button>

      <div className="ml-auto">
        <Button variant="outline" onClick={() => setFilter('todas')} className="flex gap-2">
          <ListFilter size={16} /> Todas
        </Button>
      </div>
    </div>
  );
}
