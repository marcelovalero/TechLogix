'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { assessments, assessmentQuestions, AssessmentInfo } from '@/lib/assessments-data';
import type { AssessmentQuestion, TeamMember, AssessmentResult } from '@/lib/types';
import { teamMembers } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Loader2, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

const likertOptions = [
  { value: 1, label: 'Discordo Totalmente' },
  { value: 2, label: 'Discordo' },
  { value: 3, label: 'Neutro' },
  { value: 4, label: 'Concordo' },
  { value: 5, label: 'Concordo Totalmente' },
];

export default function TestRunnerPage() {
  const router = useRouter();
  const params = useParams();
  const { testId } = params;
  const { toast } = useToast();

  const [testInfo, setTestInfo] = React.useState<AssessmentInfo | null>(null);
  const [questions, setQuestions] = React.useState<AssessmentQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (typeof testId === 'string') {
      const info = assessments.find(a => a.id === testId);
      const testQs = (assessmentQuestions as any)[testId];

      if (info && testQs) {
        setTestInfo(info);
        setQuestions(testQs);
      } else {
        router.push('/team/assessments');
      }
    }
  }, [testId, router]);
  
  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    
    // --- INÍCIO DA LÓGICA DA CLOUD FUNCTION ---
    // Em uma arquitetura de produção, o frontend enviaria apenas as `answers`
    // para uma Cloud Function, que executaria a lógica abaixo de forma segura.
    const processAssessment = (rawAnswers: Record<string, number>, testQuestions: AssessmentQuestion[]) => {
        const scoreMap: Record<string, { total: number; count: number }> = {};
        testQuestions.forEach(q => {
            if (!scoreMap[q.axis]) {
                scoreMap[q.axis] = { total: 0, count: 0 };
            }
            // Usa 3 (Neutro) como padrão se uma pergunta não for respondida
            const answerValue = rawAnswers[q.id] || 3;
            // Inverte a pontuação para perguntas com direção negativa
            const score = q.direction === 1 ? answerValue : 6 - answerValue;
            scoreMap[q.axis].total += score;
            scoreMap[q.axis].count += 1;
        });

        const finalScores = Object.entries(scoreMap).map(([axis, data]) => ({
            subject: axis.charAt(0).toUpperCase() + axis.slice(1).replace(/_/g, ' '),
            score: parseFloat((data.total / data.count).toFixed(2)),
            fullMark: 5
        }));

        return finalScores;
    }

    const finalScores = processAssessment(answers, questions);
    // --- FIM DA LÓGICA DA CLOUD FUNCTION ---
    
    const result: AssessmentResult = {
        userId: currentUser.id,
        testType: testInfo!.title,
        scores: finalScores,
        completedAt: new Date().toISOString(),
    };

    // Salva os resultados no localStorage para simular a persistência no Firestore.
    try {
      const allResults = JSON.parse(localStorage.getItem('assessmentResults') || '{}');
      if (!allResults[currentUser.id]) {
          allResults[currentUser.id] = [];
      }
      // Remove qualquer resultado anterior para este mesmo teste antes de adicionar o novo.
      const otherResults = allResults[currentUser.id].filter((r: AssessmentResult) => r.testType !== result.testType);
      allResults[currentUser.id] = [...otherResults, result];
      localStorage.setItem('assessmentResults', JSON.stringify(allResults));
    } catch (e) {
      console.error("Falha ao salvar os resultados no localStorage", e);
    }
    
    toast({
        title: 'Teste Concluído!',
        description: `Seu resultado para o teste ${testInfo?.title} foi salvo com sucesso.`
    })

    setTimeout(() => {
        setLoading(false);
        router.push('/team/assessments');
    }, 1500);
  };

  if (!testInfo || questions.length === 0) {
    return <div className="flex items-center justify-center h-full"><Loader2 className="animate-spin" /></div>;
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] py-12">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <CardTitle className="text-2xl">{testInfo.title}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => router.back()}><ArrowLeft className="mr-2"/> Voltar</Button>
          </div>
          <CardDescription>{testInfo.description}</CardDescription>
          <div className="pt-4 space-y-2">
            <Progress value={progress} />
            <p className="text-sm text-muted-foreground text-center">Pergunta {currentQuestionIndex + 1} de {questions.length}</p>
          </div>
        </CardHeader>
        <CardContent className="py-8">
            <p className="text-lg font-semibold text-center mb-6">{currentQuestion.text}</p>
            <RadioGroup
                value={String(answers[currentQuestion.id] || '')}
                onValueChange={(val) => handleAnswer(currentQuestion.id, parseInt(val, 10))}
                className="flex flex-col md:flex-row justify-center gap-4"
            >
                {likertOptions.map(opt => (
                    <div key={opt.value} className="flex flex-col items-center space-y-2">
                        <RadioGroupItem value={String(opt.value)} id={`q-${currentQuestion.id}-opt-${opt.value}`} className="h-8 w-8" />
                        <Label htmlFor={`q-${currentQuestion.id}-opt-${opt.value}`} className="text-center text-xs text-muted-foreground">{opt.label}</Label>
                    </div>
                ))}
            </RadioGroup>
        </CardContent>
        <CardFooter className="justify-end">
            {isLastQuestion ? (
                <Button onClick={handleSubmit} disabled={!answers[currentQuestion.id] || loading} size="lg">
                    {loading && <Loader2 className="animate-spin mr-2" />}
                    Finalizar e Ver Resultado
                </Button>
            ) : (
                 <Button onClick={handleNext} disabled={!answers[currentQuestion.id]} size="lg">
                    Próxima Pergunta <ArrowRight className="ml-2" />
                </Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
