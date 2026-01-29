import * as React from 'react';
import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export function BertaIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      {...props}
    >
      {/* Antenna */}
      <path d="M15 5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2" />
      <path d="M12 4V2" />
      <circle cx="12" cy="1.5" r=".5" fill="currentColor" />

      {/* Head */}
      <rect x="4" y="7" width="16" height="13" rx="2.5" />

      {/* Side pieces */}
      <path d="M4 11h-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1" />
      <path d="M20 11h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1" />

      {/* Face */}
      <path d="M8.5 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor" stroke="none" />
      <path d="M15.5 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor" stroke="none" />
      <path d="M9 16c1-1 2-1.5 3-1.5s2 .5 3 1.5" />
    </svg>
  );
}
