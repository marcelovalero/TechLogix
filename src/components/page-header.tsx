import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type NavId = 'dashboard' | 'logbook' | 'tasks' | 'team' | 'minutes' | 'quality' | 'history' | 'client' | 'email' | 'schedule' | 'obra' | 'financial' | 'proposals' | 'ai-management' | 'checklists';

type PageHeaderProps = {
  title: string;
  navId: NavId;
  children?: ReactNode;
};

const colorClasses: Record<NavId, string> = {
  dashboard: 'text-[hsl(var(--neon-dashboard))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-dashboard)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-dashboard)/0.3)] shadow-[0_0_8px_hsl(var(--neon-dashboard)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-dashboard)/.8),0_0_12px_hsl(var(--neon-dashboard)/.5)]',
  logbook: 'text-[hsl(var(--neon-logbook))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-logbook)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-logbook)/0.3)] shadow-[0_0_8px_hsl(var(--neon-logbook)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-logbook)/.8),0_0_12px_hsl(var(--neon-logbook)/.5)]',
  tasks: 'text-[hsl(var(--neon-tasks))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-tasks)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-tasks)/0.3)] shadow-[0_0_8px_hsl(var(--neon-tasks)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-tasks)/.8),0_0_12px_hsl(var(--neon-tasks)/.5)]',
  checklists: 'text-[hsl(var(--neon-checklists))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-checklists)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-checklists)/0.3)] shadow-[0_0_8px_hsl(var(--neon-checklists)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-checklists)/.8),0_0_12px_hsl(var(--neon-checklists)/.5)]',
  team: 'text-[hsl(var(--neon-team))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-team)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-team)/0.3)] shadow-[0_0_8px_hsl(var(--neon-team)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-team)/.8),0_0_12px_hsl(var(--neon-team)/.5)]',
  minutes: 'text-[hsl(var(--neon-minutes))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-minutes)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-minutes)/0.3)] shadow-[0_0_8px_hsl(var(--neon-minutes)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-minutes)/.8),0_0_12px_hsl(var(--neon-minutes)/.5)]',
  quality: 'text-[hsl(var(--neon-quality))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-quality)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-quality)/0.3)] shadow-[0_0_8px_hsl(var(--neon-quality)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-quality)/.8),0_0_12px_hsl(var(--neon-quality)/.5)]',
  history: 'text-[hsl(var(--neon-history))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-history)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-history)/0.3)] shadow-[0_0_8px_hsl(var(--neon-history)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-history)/.8),0_0_12px_hsl(var(--neon-history)/.5)]',
  client: 'text-[hsl(var(--neon-client))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-client)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-client)/0.3)] shadow-[0_0_8px_hsl(var(--neon-client)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-client)/.8),0_0_12px_hsl(var(--neon-client)/.5)]',
  email: 'text-[hsl(var(--neon-email))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-email)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-email)/0.3)] shadow-[0_0_8px_hsl(var(--neon-email)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-email)/.8),0_0_12px_hsl(var(--neon-email)/.5)]',
  schedule: 'text-[hsl(var(--neon-schedule))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-schedule)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-schedule)/0.3)] shadow-[0_0_8px_hsl(var(--neon-schedule)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-schedule)/.8),0_0_12px_hsl(var(--neon-schedule)/.5)]',
  obra: 'text-[hsl(var(--neon-obra))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-obra)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-obra)/0.3)] shadow-[0_0_8px_hsl(var(--neon-obra)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-obra)/.8),0_0_12px_hsl(var(--neon-obra)/.5)]',
  financial: 'text-[hsl(var(--neon-financial))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-financial)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-financial)/0.3)] shadow-[0_0_8px_hsl(var(--neon-financial)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-financial)/.8),0_0_12px_hsl(var(--neon-financial)/.5)]',
  proposals: 'text-[hsl(var(--neon-proposals))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-proposals)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-proposals)/0.3)] shadow-[0_0_8px_hsl(var(--neon-proposals)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-proposals)/.8),0_0_12px_hsl(var(--neon-proposals)/.5)]',
  'ai-management': 'text-[hsl(var(--neon-ai-management))] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon-ai-management)/0.2)_0%,transparent_80%)] border-[hsl(var(--neon-ai-management)/0.3)] shadow-[0_0_8px_hsl(var(--neon-ai-management)/0.4)] [text-shadow:0_0_4px_hsl(var(--neon-ai-management)/.8),0_0_12px_hsl(var(--neon-ai-management)/.5)]',
};

export function PageHeader({ title, navId, children }: PageHeaderProps) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
       <h1 className={cn(
        "inline-block text-2xl sm:text-3xl font-bold tracking-tight rounded-lg border px-4 py-2",
        colorClasses[navId])
       }>{title}</h1>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
