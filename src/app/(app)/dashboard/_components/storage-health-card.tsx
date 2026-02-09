'use client';
import { storageService } from '@/services/storageService';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { HardDrive, AlertTriangle, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const STORAGE_LIMIT_MB = 5;
const CRITICAL_THRESHOLD_MB = 4;

export function StorageHealthCard() {
  const [usage, setUsage] = useState(0);
  const { toast } = useToast();

  const checkUsage = () => {
    const currentUsage = storageService.getStorageUsage();
    setUsage(currentUsage);
  };

  useEffect(() => {
    checkUsage();
  }, []);

  const handlePurge = () => {
    storageService.purgeOldAttachments();
    checkUsage();
    toast({
      title: "Limpeza Concluída",
      description: "Anexos de tarefas antigas foram removidos para otimizar o espaço."
    });
  };

  const usagePercentage = (usage / STORAGE_LIMIT_MB) * 100;
  const isCritical = usage > CRITICAL_THRESHOLD_MB;

  return (
    <Card className={cn(isCritical && "border-destructive/50")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <HardDrive className={cn("text-muted-foreground", isCritical && "text-destructive")} />
            Armazenamento Local
        </CardTitle>
        <CardDescription>
            O sistema usa o armazenamento do seu navegador. Limpe anexos antigos se o espaço ficar baixo.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm">
            <Progress value={usagePercentage} className="h-2" indicatorClassName={cn(isCritical && "bg-destructive")} />
            <div className={cn("font-semibold", isCritical && "text-destructive")}>
                {usage.toFixed(2)} MB / {STORAGE_LIMIT_MB} MB
            </div>
        </div>
        {isCritical && (
            <div className="flex flex-col sm:flex-row items-center gap-4 p-3 bg-destructive/10 rounded-md">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    <p className="text-sm font-medium text-destructive-foreground">Atingindo o limite! O sistema pode ficar instável.</p>
                </div>
                 <Button onClick={handlePurge} variant="destructive" size="sm" className="w-full sm:w-auto">
                    <Trash2 className="mr-2"/>
                    Limpar Anexos Antigos
                 </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
