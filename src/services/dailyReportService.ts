// src/services/dailyReportService.ts

// This service will handle the logic for creating, updating, and fetching Daily Reports (RDO).
// It will integrate with the storageService to persist data.

import type { DailyReport } from '@/lib/types';
import { storageService } from './storageService';

export const dailyReportService = {
  getReportForDate(projectId: string, date: string): DailyReport | null {
    const allReports = storageService.get<DailyReport[]>('daily_reports') || [];
    return allReports.find(r => r.projectId === projectId && r.date === date) || null;
  },

  saveReport(report: DailyReport): void {
    const allReports = storageService.get<DailyReport[]>('daily_reports') || [];
    const reportIndex = allReports.findIndex(r => r.id === report.id);

    if (reportIndex > -1) {
      allReports[reportIndex] = report;
    } else {
      allReports.push(report);
    }
    storageService.save('daily_reports', allReports);
  }
};
