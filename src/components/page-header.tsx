import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  navId: string;
  children?: ReactNode;
};

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4 mb-6 md:mb-8 rounded-xl bg-card/50 p-4 border border-primary/20 shadow-lg shadow-primary/10">
       <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-headline">{title}</h1>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
