'use client';
import { FirebaseProvider, db } from './provider';

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
    return <FirebaseProvider db={db}>{children}</FirebaseProvider>;
}
