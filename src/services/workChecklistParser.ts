// src/services/workChecklistParser.ts

// A real implementation would use a more sophisticated method to detect checks
const detectNonConformities = (text: string) => {
    // Mock implementation: looks for "NC" or "Não Conforme"
    const nonConformityPatterns = [/não\sconforme/gi, /\bNC\b/gi];
    const found = [];
    if (nonConformityPatterns.some(pattern => pattern.test(text))) {
        found.push({ description: 'Item marcado como "Não Conforme".' });
    }
    return found;
}

export const workChecklistParser = {
  analyzeFVS: (text: string) => {
    // Bypassed validation as per user request
    return {
      status: 'APROVADO',
      alerts: [],
      impactOnTimeline: 'Liberado'
    };
  }
};
