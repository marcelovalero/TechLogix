'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { GoNoGoCategory } from '@/lib/types';
import { goNoGoQuestions } from '@/lib/data';
import { Slider } from '@/components/ui/slider';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip as ChartTooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Check, X, AlertTriangle } from 'lucide-react';


interface GoNoGoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAssessmentComplete: (result: any) => void;
}

export function GoNoGoDialog({ open, onOpenChange, onAssessmentComplete }: GoNoGoDialogProps) {
  const { toast } = useToast();
  const [scores, setScores] = React.useState<Record<GoNoGoCategory, number>>({
    'Capacidade Técnica': 3,
    'Saúde Financeira': 3,
    'Relação Estratégica': 3,
    'Prazo e Logística': 3,
    'Concorrência': 3,
  });
  const [finalScore, setFinalScore] = React.useState(0);
  const [decision, setDecision] = React.useState<'Go' | 'Analytic' | 'No-Go' | null>(null);

  const handleScoreChange = (category: GoNoGoCategory, value: number) => {
    setScores(prev => ({ ...prev, [category]: value }));
  };

  const calculateScore = () => {
    const totalScore = Object.values(scores).reduce((acc, score) => acc + score, 0);
    const maxScore = goNoGoQuestions.length * 5;
    const percentage = (totalScore / maxScore) * 100;
    setFinalScore(Math.round(percentage));

    if (percentage > 70) {
      setDecision('Go');
    } else if (percentage >= 50) {
      setDecision('Analytic');
    } else {
      setDecision('No-Go');
    }
  };

  React.useEffect(() => {
    if(open) {
        calculateScore();
    }
  }, [scores, open]);

  const decisionConfig = {
      'Go': {
          color: 'text-health-good',
          bgColor: 'bg-health-good/10',
          borderColor: 'border-health-good/30',
          icon: Check,
          text: 'Go',
          description: 'Sinal Verde - A proposta tem alta probabilidade de sucesso. Recomendado prosseguir.'
      },
      'Analytic': {
          color: 'text-health-warning',
          bgColor: 'bg-health-warning/10',
          borderColor: 'border-health-warning/30',
          icon: AlertTriangle,
          text: 'Análise Requerida',
          description: 'Sinal Amarelo - A proposta possui riscos. Requer aprovação de um gestor.'
      },
      'No-Go': {
          color: 'text-health-danger',
          bgColor: 'bg-health-danger/10',
          borderColor: 'border-health-danger/30',
          icon: X,
          text: 'No-Go',
          description: 'Sinal Vermelho - A proposta tem baixa probabilidade de sucesso. Recomendado declinar.'
      }
  }

  const chartData = Object.entries(scores).map(([name, score]) => ({
    subject: name,
    score: score,
    fullMark: 5,
  }));
  
  const currentDecision = decision ? decisionConfig[decision] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Matriz de Viabilidade (Go/No-Go)</DialogTitle>
          <DialogDescription>
            Avalie os parâmetros antes de iniciar a proposta. Esta análise ajuda a focar esforços em oportunidades com maior chance de sucesso.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
            <div className="space-y-6">
                {goNoGoQuestions.map(({category, question}) => (
                    <div key={category} className="space-y-3">
                        <Label className="font-semibold">{category}: <span className="font-normal text-muted-foreground">{question}</span></Label>
                        <div className="flex items-center gap-4">
                            <Slider
                                value={[scores[category]]}
                                onValueChange={(value) => handleScoreChange(category, value[0])}
                                min={1}
                                max={5}
                                step={1}
                            />
                            <span className="font-bold text-lg w-8 text-center">{scores[category]}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex flex-col gap-4">
                <Card className={cn(currentDecision?.bgColor, currentDecision?.borderColor)}>
                    <CardHeader className="flex-row items-center gap-4 space-y-0">
                         {currentDecision && <currentDecision.icon className={cn("w-10 h-10", currentDecision.color)}/>}
                        <div>
                            <CardTitle className={cn("text-2xl", currentDecision?.color)}>{currentDecision?.text}</CardTitle>
                            <p className="text-muted-foreground text-sm">{currentDecision?.description}</p>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-center">{finalScore}<span className="text-2xl text-muted-foreground">%</span></p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Equilíbrio da Proposta</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                                <PolarGrid stroke="hsl(var(--border))" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                                <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6}/>
                                <ChartTooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                 </Card>
            </div>
        </div>

        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Cancelar</Button></DialogClose>
          <Button onClick={() => onAssessmentComplete(decision)} disabled={decision === 'No-Go'}>
            {decision === 'Analytic' ? 'Solicitar Aprovação' : 'Prosseguir com Proposta'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
