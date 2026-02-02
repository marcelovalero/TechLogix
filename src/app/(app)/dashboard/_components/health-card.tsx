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
  good: 'border-t-health-good',
  warning: 'border-t-health-warning',
  danger: 'border-t-health-danger',
  neutral: 'border-t-primary',
};

export function HealthCard({ title, value, description, status, icon: Icon }: HealthCardProps) {
  return (
    <Card className={cn("border-border/50 border-t-4", statusClasses[status])}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-4xl font-bold">
            {value}
        </div>
        <p className="text-xs text-muted-foreground/70 pt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
