import * as React from 'react';

export function SvgLogo() {
  return (
    <svg viewBox="0 0 250 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
        <g transform="translate(5, 5)">
            <path d="M -5 0 h 5 C 50 0, 50 32, -5 32 Z" fill="hsl(var(--logo-gray))"/>
            <path d="M -5 28 h 5 C 55 28, 55 60, -5 60 Z" fill="hsl(var(--logo-red))"/>
        </g>
        <g transform="translate(70, 0)">
            <text
                x="0" y="40"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="38"
                fontWeight="bold"
                fill="hsl(var(--foreground))"
            >
                BERTON
            </text>
            <line x1="0" y1="52" x2="160" y2="52" stroke="hsl(var(--logo-red))" strokeWidth="1.5"/>
            <text
                x="0" y="70"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="14"
                fill="hsl(var(--foreground))"
                letterSpacing="2.5"
            >
                ENGENHARIA
            </text>
        </g>
    </svg>
  );
}
