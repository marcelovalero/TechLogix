// src/services/financialImpactService.ts

export const financialImpactService = {
  /**
   * Calcula o custo extra baseado no deslocamento da data final
   */
  calculateDelayCost: (project: any, daysDelayed: number) => {
    // Custos típicos extraídos dos procedimentos da Berton
    const dailyFixedCosts = (project.budget.fixedCosts / 30) || 5000; // Ex: Gestão, Aluguéis, Canteiro
    const dailyOpportunityCost = (project.budget.totalValue * 0.0003) || 1500; // Estimativa de 1% ao mês
    
    const directCost = dailyFixedCosts * daysDelayed;
    const indirectCost = dailyOpportunityCost * daysDelayed;
    
    return {
      totalImpact: directCost + indirectCost,
      breakdown: {
        fixed: directCost,
        opportunity: indirectCost
      },
      severity: daysDelayed > 15 ? 'CRITICAL' : 'WARNING'
    };
  }
};
