'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { AssessmentCard } from './_components/assessment-card';
import { assessments, AssessmentInfo } from '@/lib/assessments-data';
import type { AssessmentResult, TeamMember } from '@/lib/types';
import { teamMembers, assessmentResults as mockResults } from '@/lib/data';
import { AssessmentResultsDialog } from './_components/assessment-results-dialog';
import { useToast } from '@/hooks/use-toast';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];
const isManager = currentUser.role === 'Admin' || currentUser.role.includes('Gestor');

export default function AssessmentsPage() {
  const { toast } = useToast();
  const [results, setResults] = React.useState<AssessmentResult[]>([]);
  const [selectedResults, setSelectedResults] = React.useState<AssessmentResult[] | null>(null);

  React.useEffect(() => {
    // Simulate fetching results for the current user
    const userResults = mockResults.filter(r => r.userId === currentUser.id);
    const storedResultsData = JSON.parse(localStorage.getItem('assessmentResults') || '{}');
    const storedResults = storedResultsData[currentUser.id] || [];

    const combined = [...userResults, ...storedResults];
    setResults(combined);
  }, []);

  // Save results to localStorage whenever they change
  React.useEffect(() => {
    try {
        const allResults = JSON.parse(localStorage.getItem('assessmentResults') || '{}');
        allResults[currentUser.id] = results;
        localStorage.setItem('assessmentResults', JSON.stringify(allResults));
    } catch(e) {
        console.error("Failed to save results to local storage", e);
    }
  }, [results]);

  const getTestStatus = (testType: string): 'Pendente' | 'Em Andamento' | 'Concluído' => {
    const testResults = results.filter(r => r.testType === testType);
    if (testResults.length > 0) {
      return 'Concluído';
    }
    // Logic for "Em Andamento" would check for partial results in localStorage
    return 'Pendente';
  };
  
  const handleViewResults = (testType: AssessmentInfo['title']) => {
      const testResults = results
        .filter(r => r.testType === testType)
        .sort((a,b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
      
      if (testResults.length > 0) {
          setSelectedResults(testResults);
      }
  }
  
  const handleUpdateResult = (updatedResult: AssessmentResult) => {
    setResults(prev => prev.map(r => r.completedAt === updatedResult.completedAt && r.testType === updatedResult.testType ? updatedResult : r));
    toast({ title: "Solicitação enviada", description: "Seu gestor foi notificado para reavaliar o teste." });
    setSelectedResults(null); // Close dialog
  }

  const handleResetTest = (testType: AssessmentInfo['title']) => {
    setResults(prev => prev.filter(r => r.testType !== testType));
    toast({ title: "Teste Resetado", description: `O colaborador pode realizar o teste "${testType}" novamente.` });
  }

  return (
    <>
      <PageHeader title="Avaliações de Performance" navId="team" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {assessments.map(test => {
          const resultsForTest = results
            .filter(r => r.testType === test.title)
            .sort((a,b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
          
          return (
            <AssessmentCard 
              key={test.id} 
              test={test} 
              results={resultsForTest} 
              isManager={isManager}
              onViewResults={() => handleViewResults(test.title)}
              onResetTest={() => handleResetTest(test.title)}
            />
          );
        })}
      </div>

      <AssessmentResultsDialog
        open={!!selectedResults}
        onOpenChange={(open) => !open && setSelectedResults(null)}
        results={selectedResults}
        isManager={isManager}
        onUpdateResult={handleUpdateResult}
      />
    </>
  );
}
