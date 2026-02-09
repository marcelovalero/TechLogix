import { storageService } from './storageService';
import type { FinancialProject, CashFlowData, CostCategory, AccountEntry } from '@/lib/types';
import { 
    financialProjects as initialFinancialProjects, 
    cashFlowData as initialCashFlowData, 
    costCategories as initialCostCategories, 
    accountEntries as initialAccountEntries 
} from '@/lib/data';

function initializeData<T>(key: string, initialData: T): T {
    const storedData = storageService.get<T>(key);
    if (storedData && Array.isArray(storedData) && storedData.length > 0) {
        return storedData;
    }
    storageService.save(key, initialData);
    return initialData;
}

export const financeService = {
  getFinancialSummary: () => {
    const projects = initializeData<FinancialProject[]>('financialProjectsData', initialFinancialProjects);
    
    const totalRevenue = projects.reduce((acc, p) => acc + p.totalRevenue, 0);
    const totalActualCost = projects.reduce((acc, p) => acc + p.actualCost, 0);
    
    return {
      totalRevenue,
      totalActualCost,
      totalProfit: totalRevenue - totalActualCost,
      projects: projects.sort((a, b) => b.profit - a.profit)
    };
  },

  getCashFlow: (): CashFlowData[] => {
    return initializeData<CashFlowData[]>('cashFlowData', initialCashFlowData);
  },
  
  getCostCategories: (): CostCategory[] => {
      return initializeData<CostCategory[]>('costCategoriesData', initialCostCategories);
  },

  getAccountEntries: (): AccountEntry[] => {
      return initializeData<AccountEntry[]>('accountEntriesData', initialAccountEntries);
  }
};
