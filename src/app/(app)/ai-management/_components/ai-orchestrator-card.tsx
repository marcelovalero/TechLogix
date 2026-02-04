'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { assessments, type AssessmentInfo } from '@/lib/assessments-data';
import type { AIOrchestratorConfig } from '@/lib/types';
import { BrainCircuit, Loader2, Save } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const aiModelOptions = [
    { value: 'gemini-1.5-pro', label: 'Google Gemini 1.5 Pro' },
    { value: 'gpt-4o', label: 'OpenAI GPT-4o' },
    { value: 'claude-3.5-sonnet', label: 'Claude 3.5 Sonnet' },
];

const initialConfig: AIOrchestratorConfig = {
    bigFive: 'gemini-1.5-pro',
    disc: 'gemini-1.5-pro',
    mbti: 'gpt-4o',
    strengths: 'claude-3.5-sonnet',
};

export function AIOrchestratorCard() {
    const { toast } = useToast();
    const [config, setConfig] = React.useState<AIOrchestratorConfig>(initialConfig);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isAlertOpen, setIsAlertOpen] = React.useState(false);

    React.useEffect(() => {
        try {
            const storedConfig = localStorage.getItem('aiOrchestratorConfig');
            if (storedConfig) {
                setConfig(JSON.parse(storedConfig));
            }
        } catch (e) {
            console.error("Failed to load orchestrator config from localStorage", e);
        }
    }, []);

    const handleConfigChange = (testId: string, model: string) => {
        setConfig(prev => ({ ...prev, [testId]: model }));
    };

    const handleSaveChanges = async () => {
        setIsLoading(true);
        // Simulate calling a Cloud Function to update Remote Config
        await new Promise(resolve => setTimeout(resolve, 1500));

        try {
            localStorage.setItem('aiOrchestratorConfig', JSON.stringify(config));
            toast({
                title: 'Publicado com Sucesso!',
                description: 'A nova configuração de IA foi publicada e já está ativa.',
            });
        } catch (e) {
            toast({
                variant: 'destructive',
                title: 'Erro ao Salvar',
                description: 'Não foi possível salvar a configuração localmente.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BrainCircuit className="text-primary" />
                        Orquestrador de IA para Avaliações
                    </CardTitle>
                    <CardDescription>
                        Selecione qual modelo de Inteligência Artificial será responsável por analisar os resultados de cada teste de perfil. As alterações são aplicadas globalmente.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {assessments.map((test: AssessmentInfo) => (
                        <div key={test.id} className="grid grid-cols-3 items-center gap-4">
                            <Label className="font-semibold">{test.title}</Label>
                            <div className="col-span-2">
                                <Select
                                    value={config[test.id] || ''}
                                    onValueChange={(model) => handleConfigChange(test.id, model)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione um modelo de IA" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {aiModelOptions.map(option => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                    <Button onClick={() => setIsAlertOpen(true)} disabled={isLoading}>
                        {isLoading ? (
                            <Loader2 className="mr-2 animate-spin" />
                        ) : (
                            <Save className="mr-2" />
                        )}
                        {isLoading ? 'Publicando...' : 'Salvar e Publicar Alterações'}
                    </Button>
                </CardFooter>
            </Card>

            <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirmar Alteração Global?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Você está prestes a alterar os provedores de IA para os testes de perfil. Esta ação afetará todas as análises futuras em todo o sistema. Deseja continuar?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                setIsAlertOpen(false);
                                handleSaveChanges();
                            }}
                        >
                            Confirmar e Publicar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
