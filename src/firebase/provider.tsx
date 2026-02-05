'use client';

import { firebaseApp } from '@/firebase/config';
import type { FirebaseApp } from 'firebase/app';
import * as React from 'react';

const FirebaseAppContext = React.createContext<FirebaseApp | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseAppContext.Provider value={firebaseApp}>
      {children}
    </FirebaseAppContext.Provider>
  );
}

export function useFirebaseApp() {
  const app = React.useContext(FirebaseAppContext);
  if (!app) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider. Make sure to wrap your layout in <FirebaseClientProvider>. You might also need to add your Firebase config to src/firebase/config.ts');
  }
  return app;
}
