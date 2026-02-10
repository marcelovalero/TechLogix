'use client';

import dynamic from 'next/dynamic';
import { AppHeader } from '@/components/app/app-header';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { AnalysisNotifier } from '@/components/app/analysis-notifier';

const BertaAssistant = dynamic(
  () => import('@/components/app/berta-assistant').then(mod => mod.BertaAssistant),
  { ssr: false }
);

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseClientProvider>
      <div className="flex min-h-screen w-full flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          {children}
        </main>
        <BertaAssistant />
        <AnalysisNotifier />
      </div>
    </FirebaseClientProvider>
  );
}
