'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, Camera, List, Ruler, AlertCircle } from 'lucide-react';

interface TimelineFiltersProps {
  onFilterChange: (filters: string[]) => void;
}

export function TimelineFilters({ onFilterChange }: TimelineFiltersProps) {
  const [activeFilters, setActiveFilters] = React.useState<string[]>(['all']);

  const toggleFilter = (filter: string) => {
    let newFilters = [...activeFilters];
    
    // If 'all' is clicked, or if removing the last filter, just select 'all'.
    if (filter === 'all' || (newFilters.length === 1 && newFilters[0] === filter)) {
      newFilters = ['all'];
    } else {
      // Remove 'all' if any other filter is selected
      newFilters = newFilters.filter(f => f !== 'all');
      
      // Toggle the clicked filter
      if (newFilters.includes(filter)) {
        newFilters = newFilters.filter(f => f !== filter);
      } else {
        newFilters.push(filter);
      }
    }
    
    // If all specific filters are deselected, go back to 'all'
    if (newFilters.length === 0) {
      newFilters = ['all'];
    }
    
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  const getButtonVariant = (filter: string) => {
    return activeFilters.includes(filter) ? 'default' : 'outline';
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4 p-2 bg-card/50 rounded-lg border">
      <Button size="sm" variant={getButtonVariant('all')} onClick={() => toggleFilter('all')}>
        <List className="mr-2" /> Todos
      </Button>
      <Button size="sm" variant={getButtonVariant('pendente')} onClick={() => toggleFilter('pendente')}>
        <AlertCircle className="mr-2" /> Pendentes
      </Button>
      <Button size="sm" variant={getButtonVariant('concluido')} onClick={() => toggleFilter('concluido')}>
        <Check className="mr-2" /> Concluídos
      </Button>
      <Button size="sm" variant={getButtonVariant('hasPhoto')} onClick={() => toggleFilter('hasPhoto')}>
        <Camera className="mr-2" /> Com Fotos
      </Button>
      <Button size="sm" variant={getButtonVariant('hasMeasurement')} onClick={() => toggleFilter('hasMeasurement')}>
        <Ruler className="mr-2" /> Com Medição
      </Button>
    </div>
  );
}

    