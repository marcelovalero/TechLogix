'use client';

import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, AlertCircle, ListFilter, PlusCircle } from "lucide-react";
import type { LogbookFilter } from '@/app/(app)/minutes/page';

interface TaskFiltersProps {
    currentFilter: LogbookFilter, 
    setFilter: (f: LogbookFilter) => void,
    onAddTask: () => void;
}

export function TaskFilters({ currentFilter, setFilter, onAddTask }: TaskFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 p-2 bg-muted/50 rounded-lg border">
      <div className="flex flex-wrap gap-2">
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
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => setFilter('todas')} className="flex gap-2">
          <ListFilter size={16} /> Todas
        </Button>
        <Button onClick={onAddTask} className="gap-2">
            <PlusCircle size={18} />
            Adicionar Registro
        </Button>
      </div>
    </div>
  );
}
