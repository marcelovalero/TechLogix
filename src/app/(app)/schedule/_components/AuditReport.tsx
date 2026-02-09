'use client';
import type { AuditIssue } from '@/services/scheduleAuditService';
import { cn } from '@/lib/utils';

export function AuditReport({ issues }: { issues: AuditIssue[] }) {
  const criticalCount = issues.filter(i => i.severity === 'CRITICAL').length;

  return (
    <div className="mt-6 space-y-4">
      <div className={cn('p-4 rounded-xl border flex items-center justify-between',
         criticalCount > 0 ? 'bg-destructive/10 border-destructive/50' : 'bg-health-good/10 border-health-good/50'
      )}>
        <div>
          <h3 className="text-sm font-bold">Saúde da Lógica do Cronograma</h3>
          <p className="text-xs opacity-70">{issues.length} inconsistências encontradas.</p>
        </div>
        <div className="text-2xl font-black">{criticalCount > 0 ? '❌' : '✅'}</div>
      </div>

      <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
        {issues.map((issue, idx) => (
          <div key={idx} className="p-3 bg-secondary border border-border rounded-lg flex gap-3">
            <span className={cn('text-xs mt-0.5', issue.severity === 'CRITICAL' ? 'text-destructive' : 'text-health-warning')}>●</span>
            <div>
              <p className="text-sm font-bold text-foreground">{issue.taskName} <span className="text-xs text-muted-foreground">(ID: {issue.taskId})</span></p>
              <p className="text-xs text-muted-foreground mt-0.5">{issue.message}</p>
              <p className="text-[10px] text-primary mt-1 italic">💡 Sugestão: {issue.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
