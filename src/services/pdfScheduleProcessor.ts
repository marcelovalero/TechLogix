'use client';

import { parseSchedulePdf } from '@/ai/flows/schedule-parser-flow';

const fileToDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const pdfScheduleProcessor = {
  /**
   * Recebe o PDF do cronograma de grandes edifícios e extrai as etapas
   */
  processDesignSchedule: async (pdfFile: File) => {
    // 1. Convert file to data URI for Genkit
    const pdfDataUri = await fileToDataURL(pdfFile);

    // 2. IA maps: Milestone, Finish Date, Responsible
    const extractedData = await parseSchedulePdf({ pdfDataUri });
    
    // 3. The AI prompt also asks to identify critical path implicitly.
    // The structured output is then returned.

    return {
      type: 'DESIGN_ONLY',
      phases: extractedData.tasks.map(item => ({
        milestone: item.task,
        deadline: item.finishDate,
        status: 'EXTRACTED_FROM_PDF'
      }))
    };
  }
};
