'use client';

import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wifi, Circle } from 'lucide-react';
import type { SyncStatus } from '@/lib/types';
import { cn } from '@/lib/utils';


interface SyncStatusMonitorProps {
  lastSyncs: SyncStatus[];
}

export function SyncStatusMonitor({ lastSyncs }: SyncStatusMonitorProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
            <Wifi className="text-primary" />
            Sincronização Mobile (FVS)
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Conectado ao app de campo.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
          {lastSyncs.map(sync => (
            <div key={sync.id} className="p-3 rounded-lg flex items-center justify-between bg-secondary/50 border border-border/50">
              <div>
                <p className="text-sm font-bold text-foreground">{sync.taskName}</p>
                <p className="text-[10px] text-muted-foreground">{sync.time} - Por: {sync.user}</p>
              </div>
              <div className="text-right">
                <span className={cn('text-sm font-black', sync.ic === 100 ? 'text-green-500' : 'text-amber-500')}>
                  IC: {sync.ic}%
                </span>
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">
                  {sync.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
