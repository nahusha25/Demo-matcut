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
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
          dark ? 'bg-white p-1 shadow-xs' : ''
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Inverted triangle at top (original periwinkle-blue) */}
          <path
            d="M16 11H48L32 29L16 11Z"
            stroke="#7982c2"
            strokeWidth="4"
            strokeLinejoin="round"
            fill="rgba(121,130,194,0.14)"
          />
          {/* Outer M frame (original royal blue) */}
          <path
            d="M11 53V13L32 34L53 13V53"
            stroke="#23398d"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center vertical stem & crossbar */}
          <path
            d="M32 34V53M22 40H42"
            stroke="#23398d"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-extrabold tracking-tight sm:text-xl ${
              dark ? 'text-white' : 'text-[#23398d]'
            }`}
          >
            MATCUT
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
              dark ? 'text-blue-200' : 'text-[#4b5563]'
            }`}
          >
            SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
};
