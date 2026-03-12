import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  fontSize?: number;
  fontWeight?: string | number;
  fill?: string;
  dominantBaseline?: 'auto' | 'use-script' | 'no-change' | 'reset-size' | 'alphabetic' | 'ideographic' | 'middle' | 'central' | 'mathematical' | 'hanging' | 'text-before-edge' | 'text-after-edge';
}

export default function SvgTextLogo({
  text,
  className = '',
  fontSize = 32,
  fontWeight = 700,
  fill = '#000000',
  dominantBaseline = 'central',
}: SvgTextLogoProps) {
  return (
    <svg
      viewBox={`0 0 ${text.length * fontSize * 0.6} ${fontSize * 1.5}`}
      className={`w-full h-auto ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline={dominantBaseline}
        fontSize={fontSize}
        fontWeight={fontWeight}
        fill={fill}
        fontFamily="inherit"
      >
        {text}
      </text>
    </svg>
  );
}