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
    // Busca por padrões de "X" ou "Check" em campos de Não Conformidade
    const ncsFound = detectNonConformities(text);
    
    return {
      status: ncsFound.length > 0 ? 'REPROVADO' : 'APROVADO',
      alerts: ncsFound.map(nc => `Falha detectada no item: ${nc.description}`),
      impactOnTimeline: ncsFound.length > 0 ? 'Bloqueia sucessora no cronograma' : 'Liberado'
    };
  }
};
