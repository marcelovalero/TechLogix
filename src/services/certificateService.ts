import { storageService } from './storageService';
import { v4 as uuidv4 } from 'uuid';
import type { EntityId } from '@/lib/types';

export const certificateService = {
  issueCertificate: (userId: EntityId, projectId: EntityId) => {
    const certificateHash = uuidv4();
    
    const newCertificate = {
      id: certificateHash,
      issuerId: userId,
      projectId: projectId,
      issueDate: new Date().toISOString(),
      isValid: true
    };

    const registry = storageService.get<any[]>('certificates_registry') || [];
    storageService.save('certificates_registry', [...registry, newCertificate]);

    return newCertificate;
  }
};
