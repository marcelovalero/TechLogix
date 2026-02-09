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
import { storageService } from '@/services/storageService';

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
  
  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!testInfo) return;
    setLoading(true);

    try {
      // --- ARQUITETURA FULLSTACK: CHAMADA PARA A CLOUD FUNCTION ---
      // No frontend, a responsabilidade é apenas chamar a Cloud Function
      // `processTestResult` e aguardar o resultado. A lógica de cálculo
      // de score foi removida daqui e agora reside no backend.
      // Exemplo da chamada:
      // const functions = getFunctions(app);
      // const processTestResult = httpsCallable(functions, 'processTestResult');
      // const { data } = await processTestResult({ testId: testInfo.id, userAnswers: answers });
      // const result = data.result as AssessmentResult;
      // -------------------------------------------------------------

      // --- SIMULAÇÃO DA CHAMADA E RESULTADO PARA PROTOTIPAGEM ---
      // Como não podemos implantar uma Cloud Function, simulamos o resultado aqui.
      const finalScores = questions.map(q => ({
          subject: q.axis.charAt(0).toUpperCase() + q.axis.slice(1).replace(/_/g, ' '),
          score: (answers[q.id] || Math.random() * 4 + 1), // Usa a resposta real ou uma aleatória para o visual
          fullMark: 5,
      }));
      const uniqueScores = Array.from(new Map(finalScores.map(item => [item.subject, item])).values());
      
      const simulatedResult: AssessmentResult = {
          userId: currentUser.id,
          testType: testInfo.title,
          scores: uniqueScores,
          completedAt: new Date().toISOString(),
      };
      // --- FIM DA SIMULAÇÃO ---

      // A partir daqui, o código continua igual, salvando o resultado (agora simulado)
      const allResults = storageService.get<Record<string, AssessmentResult[]>>('assessmentResults') || {};
      if (!allResults[currentUser.id]) {
          allResults[currentUser.id] = [];
      }
      const userResults = allResults[currentUser.id] || [];
      allResults[currentUser.id] = [...userResults, simulatedResult];
      storageService.save('assessmentResults', allResults);
      
      toast({
          title: 'Teste Concluído!',
          description: `Seu resultado para o teste ${testInfo?.title} foi salvo com sucesso.`
      });

      // Simula a latência da rede
      await new Promise(resolve => setTimeout(resolve, 1500));

      setLoading(false);
      router.push('/team/assessments');

    } catch (error) {
       console.error("Erro ao processar o teste:", error);
       setLoading(false);
       toast({
          variant: 'destructive',
          title: 'Erro!',
          description: 'Não foi possível salvar seu resultado. Tente novamente.'
       });
    }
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
        <CardFooter className="flex justify-between items-center">
            <Button variant="outline" onClick={handleBack} disabled={currentQuestionIndex === 0}>
                <ArrowLeft className="mr-2"/> Voltar
            </Button>
            {isLastQuestion ? (
                <Button onClick={handleSubmit} disabled={!answers[currentQuestion.id] || loading} size="lg">
                    {loading && <Loader2 className="animate-spin mr-2" />}
                    Enviar Teste para o Gestor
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
