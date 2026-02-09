// src/services/storageService.ts

export const storageService = {
  save: <T>(key: string, data: T): void => {
    if (typeof window === 'undefined') return;
    
    // Simula latência de rede em modo de desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log(`[STORAGE] Salvando em ${key}...`);
    }

    localStorage.setItem(`berton_${key}`, JSON.stringify(data));
  },

  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    const item = localStorage.getItem(`berton_${key}`);
    return item ? JSON.parse(item) : null;
  }
};
