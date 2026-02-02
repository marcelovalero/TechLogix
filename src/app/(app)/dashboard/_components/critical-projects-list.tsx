'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { ProjectHealth } from '@/lib/types';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CriticalProjectsListProps {
  projects: ProjectHealth[];
}

const statusClasses: Record<ProjectHealth['status'], string> = {
  good: 'bg-health-good/20 text-health-good-foreground border-health-good/30',
  warning: 'bg-health-warning/20 text-health-warning-foreground border-health-warning/30',
  danger: 'bg-health-danger/20 text-health-danger-foreground border-health-danger/30',
  neutral: '',
};

export function CriticalProjectsList({ projects }: CriticalProjectsListProps) {
  const criticalProjects = projects.filter(p => p.status === 'danger' || p.status === 'warning').sort((a,b) => a.isp - b.isp);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Projetos que Exigem Atenção</CardTitle>
        <CardDescription>Lista de projetos com os menores Índices de Saúde (ISP).</CardDescription>
      </CardHeader>
      <CardContent>
        {criticalProjects.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Projeto</TableHead>
                <TableHead>ISP</TableHead>
                <TableHead>Principal Risco</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {criticalProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>
                     <Badge className={cn('font-bold', statusClasses[project.status])}>{project.isp}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{project.mainRisk}</TableCell>
                  <TableCell className="text-right">
                    <Link href="/proposals" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
                      Analisar
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="flex items-center justify-center h-40 text-center text-muted-foreground">
            <p>Nenhum projeto em estado crítico no momento. <br/> Bom trabalho!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
