'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { AssessmentCard } from './_components/assessment-card';
import { assessments, AssessmentInfo } from '@/lib/assessments-data';
import type { AssessmentResult, TeamMember } from '@/lib/types';
import { teamMembers, assessmentResults as mockResults } from '@/lib/data';
import { AssessmentResultsDialog } from './_components/assessment-results-dialog';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

export default function AssessmentsPage() {
  const [results, setResults] = React.useState<AssessmentResult[]>([]);
  const [selectedResult, setSelectedResult] = React.useState<AssessmentResult | null>(null);

  React.useEffect(() => {
    // Simulate fetching results for the current user
    const userResults = mockResults.filter(r => r.userId === currentUser.id);
    const storedResults = JSON.parse(localStorage.getItem('assessmentResults') || '{}')[currentUser.id] || [];
    const combined = [...userResults, ...storedResults];
    const uniqueResults = Array.from(new Map(combined.map(item => [item.testType, item])).values());
    setResults(uniqueResults);
  }, []);

  const getTestStatus = (testType: string): 'Pendente' | 'Em Andamento' | 'Concluído' => {
    const result = results.find(r => r.testType === testType);
    if (result) {
      return 'Concluído';
    }
    // Logic for "Em Andamento" would check for partial results in localStorage
    return 'Pendente';
  };
  
  const handleViewResults = (testType: AssessmentInfo['title']) => {
      const result = results.find(r => r.testType === testType);
      if (result) {
          setSelectedResult(result);
      }
  }

  return (
    <>
      <PageHeader title="Avaliações de Perfil" navId="team" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {assessments.map(test => (
          <AssessmentCard 
            key={test.id} 
            test={test} 
            status={getTestStatus(test.title)} 
            onViewResults={() => handleViewResults(test.title)}
          />
        ))}
      </div>

      <AssessmentResultsDialog
        open={!!selectedResult}
        onOpenChange={(open) => !open && setSelectedResult(null)}
        result={selectedResult}
      />
    </>
  );
}
