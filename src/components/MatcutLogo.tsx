import React from 'react';

interface MatcutLogoProps {
  className?: string;
  showText?: boolean;
  dark?: boolean;
}

export const MatcutLogo: React.FC<MatcutLogoProps> = ({
  className = 'h-10 w-auto',
  showText = true,
  dark = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        {/* Outer M frame */}
        <path
          d="M10 54V12L32 34L54 12V54"
          stroke={dark ? '#d4a64a' : '#6b4423'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inverted triangle accent from PDF logo */}
        <path
          d="M16 10H48L32 28L16 10Z"
          stroke={dark ? '#9ca0a5' : '#6b7280'}
          strokeWidth="3.5"
          strokeLinejoin="round"
          fill={dark ? 'rgba(244,203,99,0.18)' : 'rgba(244,203,99,0.28)'}
        />
        {/* Center vertical stem */}
        <path
          d="M32 34V54M22 40H42"
          stroke={dark ? '#ffffff' : '#6b4423'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-extrabold tracking-tight sm:text-xl ${
              dark ? 'text-white' : 'text-[#6b4423]'
            }`}
          >
            MAT-CUT
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
              dark ? 'text-[#d4a64a]' : 'text-[#4b5563]'
            }`}
          >
            SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
};
