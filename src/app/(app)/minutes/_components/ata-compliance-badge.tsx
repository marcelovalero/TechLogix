'use client';

import * as React from 'react';
import { ataAuditorService } from '@/services/ataAuditorService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface AtaComplianceBadgeProps {
  rawText: string;
}

export function AtaComplianceBadge({ rawText }: AtaComplianceBadgeProps) {
  const audit = React.useMemo(() => ataAuditorService.analyzeCompliance(rawText), [rawText]);

  const getStatusInfo = (): { variant: 'destructive' | 'default' | 'secondary'; text: string; } => {
    if (audit.score >= 75) return { variant: 'secondary', text: 'Conforme' };
    if (audit.score >= 50) return { variant: 'default', text: 'Atenção' };
    return { variant: 'destructive', text: 'Crítico' };
  };

  const statusInfo = getStatusInfo();
  
  if (!rawText.trim()) return null;

  return (
    <Card className={cn(
        'border-opacity-50',
        statusInfo.variant === 'destructive' && 'border-destructive',
        statusInfo.variant === 'default' && 'border-yellow-500',
        statusInfo.variant === 'secondary' && 'border-green-500'
    )}>
      <CardHeader className="p-3">
        <div className="flex justify-between items-center">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                Score de Conformidade Berton
                <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge>
            </CardTitle>
            <span className="text-lg font-bold">{audit.score.toFixed(0)}%</span>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
         <div className="space-y-1">
            {audit.results.map(res => (
            <div key={res.id} className="flex items-center gap-2 text-xs">
                {res.found ? <Check className="w-4 h-4 text-green-500"/> : <X className="w-4 h-4 text-red-500"/>}
                <span className={cn(res.found ? 'text-muted-foreground' : 'text-muted-foreground/60 italic')}>
                {res.label}
                </span>
            </div>
            ))}
        </div>

        {audit.score < 100 && (
            <div className="mt-3 text-xs text-yellow-400/80 italic flex items-center gap-2">
              <Info className="w-3 h-3"/>
              <p>Edite a ata para incluir os itens ausentes e melhorar o score.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
