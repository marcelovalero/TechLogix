'use client';

import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ProjectHealthStatus } from '@/lib/types';

interface HealthCardProps {
  title: string;
  value: string;
  description: string;
  status: ProjectHealthStatus;
  icon: LucideIcon;
}

const statusClasses: Record<ProjectHealthStatus, string> = {
  good: 'bg-health-good text-health-good-foreground',
  warning: 'bg-health-warning text-health-warning-foreground',
  danger: 'bg-health-danger text-health-danger-foreground',
  neutral: 'bg-muted text-muted-foreground',
};

export function HealthCard({ title, value, description, status, icon: Icon }: HealthCardProps) {
  return (
    <Card className={cn("border-0 flex flex-col", statusClasses[status])}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-inherit/80">{title}</CardTitle>
        <Icon className="h-5 w-5 text-inherit/80" />
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-4xl font-bold">
            {value}
        </div>
        <p className="text-xs text-inherit/70 pt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
