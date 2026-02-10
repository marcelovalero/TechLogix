import { storageService } from './storageService';
import type { Ata, EntityId } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

// Let's assume a function to get the current user's ID
const getCurrentUserId = (): EntityId => 'TM02'; // Mocking current user: Marcelo Valero

export type AtaInput = {
  tenantId: string;
  project: string;
  subject: string; // 'titulo' from prompt
  contentOfficial: string;
  contentStrategic?: string;
};

export const logbookService = {
  addAta(data: AtaInput): Ata {
    const allAtas = storageService.get<Ata[]>('atasData') || [];
    const newAta: Ata = {
      id: `ATA-${uuidv4().slice(0, 8)}`,
      tenantId: data.tenantId,
      project: data.project,
      subject: data.subject,
      contentOfficial: data.contentOfficial,
      contentStrategic: data.contentStrategic,
      hasStrategicAnalysis: !!data.contentStrategic,
      createdAt: new Date().toISOString(),
      createdBy: getCurrentUserId(),
      date: new Date().toISOString().split('T')[0], // For compatibility
      status: 'Aberto', // Default status
      discipline: [],
      responsibles: [],
      auditLog: {
        lastEditedBy: getCurrentUserId(),
        lastEditedAt: new Date().toISOString(),
      }
    };

    allAtas.unshift(newAta);
    storageService.save('atasData', allAtas);
    return newAta;
  },

  getAtasByTenant(tenantId: string): Ata[] {
    const allAtas = storageService.get<Ata[]>('atasData') || [];
    return allAtas.filter(ata => ata.tenantId === tenantId);
  },

  getAtaDetail(ataId: string): Ata | null {
    const allAtas = storageService.get<Ata[]>('atasData') || [];
    return allAtas.find(ata => ata.id === ataId) || null;
  },
};
