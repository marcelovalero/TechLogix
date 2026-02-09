'use client';

// Estrutura que a IA deve retornar após ler o seu PDF
export interface ParsedTask {
    id: string; // ID do MS Project (ex: 1.1.2)
    name: string;
    start: string;
    end: string;
    predecessors: string[]; // IDs das tarefas que travam esta
    isCritical: boolean; // Identificado pelo MS Project ou calculado
}
export interface ParsedSchedule {
  projectName: string;
  baselineDate: string;
  tasks: ParsedTask[];
  budget: {
    fixedCosts: number;
    totalValue: number;
    profit: number;
  }
}

export const scheduleParser = {
  /**
   * Converte o texto bruto extraído do PDF em um objeto estruturado.
   * Aqui a IA atua filtrando ruídos do cabeçalho do PDF.
   */
  parseToSchema: (rawTextFromPDF: string): ParsedSchedule => {
    // Simulação de processamento de IA
    console.log("IA analisando estrutura de cronograma...");
    
    return {
      projectName: "Obra Exemplo Berton",
      baselineDate: "2026-02-09",
      budget: {
        fixedCosts: 150000, // R$ 5k/dia
        totalValue: 5000000,
        profit: 800000
      },
      tasks: [
        { id: "1", name: "Mobilização", start: "2026-03-01", end: "2026-03-05", predecessors: [], isCritical: true },
        { id: "2", name: "Fundação", start: "2026-03-06", end: "2026-04-10", predecessors: ["1"], isCritical: true },
        { id: "3", name: "Estrutura - Subsolo", start: "2026-04-11", end: "2026-05-20", predecessors: ["2"], isCritical: true },
        { id: "4", name: "Estrutura - Térreo", start: "2026-05-21", end: "2026-06-25", predecessors: ["3"], isCritical: true },
        { id: "5", name: "Alvenaria", start: "2026-06-26", end: "2026-08-15", predecessors: ["4"], isCritical: false },
        { id: "6", name: "Instalações Hidráulicas", start: "2026-07-10", end: "2026-09-01", predecessors: ["5"], isCritical: false },
        { id: "7", name: "Instalações Elétricas", start: "2026-07-15", end: "2026-09-10", predecessors: ["5"], isCritical: false },
        { id: "8", name: "Acabamentos", start: "2026-09-11", end: "2026-12-20", predecessors: ["6", "7"], isCritical: true },
        { id: "9", name: "Pintura", start: "2026-12-21", end: "2027-01-30", predecessors: ["8"], isCritical: false },
        { id: "10", name: "Desmobilização e Limpeza", start: "2027-02-01", end: "2027-02-10", predecessors: ["9"], isCritical: true },
      ]
    };
  }
};
