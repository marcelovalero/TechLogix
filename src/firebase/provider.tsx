'use client';

import { firebaseApp } from '@/firebase/config';
import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';
import * as React from 'react';

const FirebaseAppContext = React.createContext<{app: FirebaseApp, db: Firestore} | null>(null);

export function FirebaseProvider({ children, db }: { children: React.ReactNode, db: Firestore }) {
  return (
    <FirebaseAppContext.Provider value={{ app: firebaseApp, db }}>
      {children}
    </FirebaseAppContext.Provider>
  );
}

export function useFirebaseApp() {
  const context = React.useContext(FirebaseAppContext);
  if (!context) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider. Make sure to wrap your layout in <FirebaseClientProvider>. You might also need to add your Firebase config to src/firebase/config.ts');
  }
  return context.app;
}

export function useFirestore() {
  const context = React.useContext(FirebaseAppContext);
  if (!context) {
    throw new Error('useFirestore must be used within a FirebaseProvider.');
  }
  return context.db;
}
