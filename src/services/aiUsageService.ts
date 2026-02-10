// src/services/aiUsageService.ts
import { storageService } from './storageService';
import type { AIUsageLog, AIConfig } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

const MOCK_COSTS_PER_MODEL: Record<string, number> = {
  'googleai/gemini-2.5-flash': 0.0001, // Mock cost per call
  'googleai/gemini-1.5-pro': 0.001,  // Mock cost per call (10x more expensive)
  'default': 0.0005,
};

const getConfig = async (): Promise<AIConfig> => {
    const config = await storageService.get<AIConfig>('ai_config');
    return config || { dailySpendLimitUSD: 5.00 }; // Default limit
};

export const aiUsageService = {
  getLogs: async (): Promise<AIUsageLog[]> => {
    return (await storageService.get<AIUsageLog[]>('ai_logs')) || [];
  },

  getDailySpend: async (): Promise<number> => {
    const logs = await aiUsageService.getLogs();
    const today = new Date().toISOString().split('T')[0];
    return logs
      .filter(log => log.timestamp.startsWith(today))
      .reduce((acc, log) => acc + log.costUSD, 0);
  },

  getLimit: async (): Promise<number> => {
    const config = await getConfig();
    return config.dailySpendLimitUSD;
  },

  setLimit: async (limit: number): Promise<void> => {
    const config = await getConfig();
    config.dailySpendLimitUSD = limit;
    await storageService.save('ai_config', config);
  },

  checkLimit: async (): Promise<void> => {
    const dailySpend = await aiUsageService.getDailySpend();
    const limit = await aiUsageService.getLimit();
    if (dailySpend >= limit) {
      throw new Error(`AI daily spend limit of $${limit.toFixed(2)} reached. Further requests are blocked for today.`);
    }
  },

  logUsage: async (data: { model: string, latency: number, userId: string }): Promise<void> => {
    const logs = await aiUsageService.getLogs();
    const cost = MOCK_COSTS_PER_MODEL[data.model] || MOCK_COSTS_PER_MODEL.default;
    
    const newLog: AIUsageLog = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      userId: data.userId,
      modelId: data.model,
      costUSD: cost,
      latencyMs: data.latency,
    };

    logs.push(newLog);
    await storageService.save('ai_logs', logs);
  }
};
