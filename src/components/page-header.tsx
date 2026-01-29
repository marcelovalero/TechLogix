import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  children?: ReactNode;
};

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
       <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-cyan-400 [text-shadow:0_0_4px_theme(colors.cyan.400/80),0_0_12px_theme(colors.cyan.400/50)]">{title}</h1>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
