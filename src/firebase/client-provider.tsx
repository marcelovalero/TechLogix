'use client';
import { FirebaseProvider } from './provider';
import { db } from '@/firebase/config';

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
    return <FirebaseProvider db={db}>{children}</FirebaseProvider>;
}
