'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert } from 'lucide-react';
import { integrityAuditorService } from '@/services/auditorIntegridade';
import { projectService } from '@/services/projectService';
import { teamMembers } from '@/lib/data'; // for user role

// Mock current user for permissions
const currentUser = teamMembers.find(m => m.role === 'Admin') ?? teamMembers[0];

type AuditWarning = {
    projectName: string;
    warnings: string[];
};

export function IntegrityAuditDashboard() {
    const [allWarnings, setAllWarnings] = useState<AuditWarning[]>([]);

    useEffect(() => {
        const projects = projectService.getProjectsByUser(currentUser.id, currentUser.role);
        const auditResults: AuditWarning[] = projects.map(project => {
            const result = integrityAuditorService.runAudit(project.id!);
            if (result.hasIssues) {
                return {
                    projectName: project.projectName!,
                    warnings: result.warnings
                };
            }
            return null;
        }).filter((result): result is AuditWarning => result !== null);

        setAllWarnings(auditResults);
    }, []);

    if (allWarnings.length === 0) {
        return null; // Don't render anything if there are no issues
    }

    return (
        <Card className="border-health-warning/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-health-warning">
                    <ShieldAlert />
                    Auditoria de Integridade de Dados
                </CardTitle>
                <CardDescription>
                    O sistema detectou inconsistências nos dados dos projetos que requerem sua atenção.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {allWarnings.map((warning, index) => (
                    <Alert key={index} variant="destructive" className="bg-health-warning/10 border-health-warning/20 text-health-warning-foreground [&>svg]:text-health-warning">
                         <ShieldAlert className="h-4 w-4" />
                        <AlertTitle>Projeto: {warning.projectName}</AlertTitle>
                        <AlertDescription>
                            <ul className="list-disc pl-5">
                                {warning.warnings.map((text, i) => <li key={i}>{text}</li>)}
                            </ul>
                        </AlertDescription>
                    </Alert>
                ))}
            </CardContent>
        </Card>
    );
}
