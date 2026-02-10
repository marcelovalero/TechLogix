'use client';
    
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HardHat, Ruler } from 'lucide-react';

interface ScheduleTypeToggleProps {
  current: 'EXECUTION' | 'DESIGN';
  onToggle: (type: 'EXECUTION' | 'DESIGN') => void;
}

export function ScheduleTypeToggle({ current, onToggle }: ScheduleTypeToggleProps) {
  return (
    <div className="flex bg-card p-1 rounded-xl border border-border w-fit mb-6">
      <button 
        type="button"
        onClick={() => onToggle('EXECUTION')}
        className={cn(
            'px-6 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2', 
            current === 'EXECUTION' ? 'bg-orange-600 text-white shadow-lg' : 'text-muted-foreground hover:text-foreground'
        )}
      >
        <HardHat size={16} />
        Execução (Obra)
      </button>
      <button 
        type="button"
        onClick={() => onToggle('DESIGN')}
        className={cn(
            'px-6 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2',
            current === 'DESIGN' ? 'bg-blue-600 text-white shadow-lg' : 'text-muted-foreground hover:text-foreground'
        )}
      >
        <Ruler size={16} />
        Projetos (Design)
      </button>
    </div>
  );
}
