// src/services/ataAuditorService.ts
export const ataAuditorService = {
  analyzeCompliance: (rawText: string) => {
    const requirements = [
      { id: 'attendees', label: 'Lista de Presentes', pattern: /(presentes|participantes|compareceram)/i },
      { id: 'next_meeting', label: 'Data da Próxima Reunião', pattern: /(próxima reunião|agendado para|nova data)/i },
      { id: 'previous_pending', label: 'Status de Pendências Anteriores', pattern: /(pauta anterior|revisão da ata|pendências)/i },
      { id: 'deadline', label: 'Prazos Definidos', pattern: /(prazo|até o dia|entrega em)/i }
    ];

    const results = requirements.map(req => ({
      ...req,
      found: req.pattern.test(rawText)
    }));

    const score = (results.filter(r => r.found).length / requirements.length) * 100;

    return {
      score,
      results,
      status: score >= 75 ? 'Conforme' : score >= 50 ? 'Atenção' : 'Crítico'
    };
  }
};
