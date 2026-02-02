import type { ReactNode } from 'react';
import { navItems } from '@/config/nav';

type PageHeaderProps = {
  title: string;
  navId: string;
  children?: ReactNode;
};

export function PageHeader({ title, navId, children }: PageHeaderProps) {
  const navItem = navItems.find((item) => item.id === navId);
  const colorHsl = navItem?.color || '280 85% 65%'; // Fallback to primary

  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4 mb-6 md:mb-8">
       <div 
         className="flex-grow rounded-lg p-4 bg-card/70"
         style={{
           border: `1px solid hsla(${colorHsl}, 0.25)`,
           boxShadow: `0 3px 15px -3px hsla(${colorHsl}, 0.2)`,
         } as React.CSSProperties}
       >
         <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-headline">{title}</h1>
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
