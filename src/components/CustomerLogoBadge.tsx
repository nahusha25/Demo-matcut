import React, { useState } from 'react';

interface CustomerLogoBadgeProps {
  name: string;
  sector: string;
  logo?: string;
  variant?: 'marquee' | 'grid';
}

export const CustomerLogoBadge: React.FC<CustomerLogoBadgeProps> = ({
  name,
  sector,
  logo,
  variant = 'marquee',
}) => {
  const [imgError, setImgError] = useState(false);

  if (variant === 'marquee') {
    return (
      <div className="group flex w-44 shrink-0 flex-col items-center justify-center px-3 py-2 text-center select-none">
        <div className="flex h-12 w-36 items-center justify-center px-2">
          {logo && !imgError ? (
            <img
              src={logo}
              alt={`${name} logo`}
              className="max-h-9 max-w-[124px] object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <span className="text-sm font-extrabold tracking-wide text-slate-800">
              {name}
            </span>
          )}
        </div>
        <p className="mt-2.5 truncate text-xs font-semibold text-[#4a5568]">
          {sector}
        </p>
      </div>
    );
  }

  return (
    <div className="group flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-4 py-5 text-center transition-all hover:border-[#c4d7eb] hover:shadow-xs">
      <div className="flex h-12 w-32 items-center justify-center">
        {logo && !imgError ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="max-h-10 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <span className="text-sm font-extrabold text-slate-800">{name}</span>
        )}
      </div>
      <p className="mt-3 text-xs font-bold text-slate-900">{name}</p>
      <p className="mt-0.5 text-[11px] text-slate-500">{sector}</p>
    </div>
  );
};
