import { intelligenceService } from '../services/intelligenceService';
import type { Task } from '../lib/types';

export const runLogbookStressTest = async (count: number = 500) => {
  console.log(`🚀 Iniciando Stress Test: Simulando ${count} registros...`);
  
  // 1. Criar massa de dados fake
  const mockData: Task[] = Array.from({ length: count }, (_, i) => ({
    id: `LOG_${i}`,
    subject: `Problema técnico número ${i} em setor aleatório`,
    summary: `Descrição detalhada do evento ocorrido no pavimento ${Math.floor(Math.random() * 20)}`,
    project: 'PROJECT_TEST',
    date: new Date().toISOString(),
    discipline: ['Geral'],
    responsibles: ['Equipe de Teste'],
    status: 'Aberto',
    priority: 'Medium',
    assignees: [],
    comments: [],
    origin: 'manual',
  }));

  const startTime = performance.now();

  // 2. Simular entrada crítica do usuário
  const userInput = "Infiltração grave detectada no duto de ar do 5º pavimento";

  // 3. Executar Busca Semântica
  const matches = await intelligenceService.findSimilarItems('PROJECT_TEST', userInput, mockData);

  const endTime = performance.now();
  const duration = endTime - startTime;

  console.table({
    "Registros Processados": count,
    "Tempo de Resposta (ms)": duration.toFixed(2),
    "Itens Similares Encontrados": matches.length,
    "Status": duration < 500 ? "✅ EXCELENTE" : duration < 2000 ? "⚠️ ALERTA" : "❌ CRÍTICO"
  });

  return { duration, matches };
};
