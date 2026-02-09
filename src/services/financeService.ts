import { storageService } from './storageService';
import type { FinancialProject, CashFlowData, CostCategory, AccountEntry } from '@/lib/types';
import { 
    financialProjects as initialFinancialProjects, 
    cashFlowData as initialCashFlowData, 
    costCategories as initialCostCategories, 
    accountEntries as initialAccountEntries 
} from '@/lib/data';

// Helper to initialize data if not present in localStorage
function initializeData<T>(key: string, initialData: T): T {
    const storedData = storageService.get<T>(key);
    if (storedData && (!Array.isArray(storedData) || storedData.length > 0)) {
        return storedData;
    }
    storageService.save(key, initialData);
    return initialData;
}


export const financeService = {
  // Busca dados financeiros com filtro de período
  getFilteredSummary: (startDate?: string, endDate?: string) => {
    const projects = initializeData<FinancialProject[]>('financial_projects', initialFinancialProjects);
    const cashFlow = initializeData<CashFlowData[]>('cash_flow_history', initialCashFlowData);

    // This is a simple month-name based filter for the mock data.
    // A production implementation would parse full dates.
    const allMonths = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const filteredFlow = cashFlow.filter(item => {
      if (!startDate || !endDate) return true;
      const itemIndex = allMonths.indexOf(item.month);
      const startIndex = allMonths.indexOf(startDate);
      const endIndex = allMonths.indexOf(endDate);
      if (startIndex === -1 || endIndex === -1 || itemIndex === -1) {
        return true; // Fallback if a month name is unexpected
      }
      return itemIndex >= startIndex && itemIndex <= endIndex;
    });

    const totalRevenue = projects.reduce((acc, p) => acc + p.totalRevenue, 0);
    const totalCost = projects.reduce((acc, p) => acc + p.actualCost, 0);

    return {
      projects,
      cashFlow: filteredFlow,
      kpis: {
        totalProfit: totalRevenue - totalCost,
        avgMargin: totalRevenue > 0 ? (totalRevenue - totalCost) / totalRevenue * 100 : 0,
        roi: totalCost > 0 ? ((totalRevenue - totalCost) / totalCost) * 100 : 0
      }
    };
  }
};
