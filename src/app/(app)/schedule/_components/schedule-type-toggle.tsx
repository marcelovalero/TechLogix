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
    <div className="flex bg-muted p-1 rounded-lg border w-fit mb-6">
      <Button
        onClick={() => onToggle('EXECUTION')}
        variant={current === 'EXECUTION' ? 'default' : 'ghost'}
        className={cn(
          "flex items-center gap-2",
          current === 'EXECUTION' && 'bg-orange-600 hover:bg-orange-600/90'
        )}
      >
        <HardHat size={16} />
        Execução (Obra)
      </Button>
      <Button
        onClick={() => onToggle('DESIGN')}
        variant={current === 'DESIGN' ? 'default' : 'ghost'}
        className={cn(
            "flex items-center gap-2",
            current === 'DESIGN' && 'bg-blue-600 hover:bg-blue-600/90'
        )}
      >
        <Ruler size={16} />
        Projetos (Design)
      </Button>
    </div>
  );
}
