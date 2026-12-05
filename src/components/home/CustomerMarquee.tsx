import React from 'react';
import { MAJOR_CUSTOMERS } from '../../data/company';
import { CustomerLogoBadge } from '../CustomerLogoBadge';

export const CustomerMarquee: React.FC = () => {
  return (
    <section className="border-b border-gray-200 bg-white py-12">
      <div className="container-x">
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.22em] text-gray-500">
          Trusted by ~2,600+ Manufacturing Plants Across 23+ Indian States
        </p>

        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee gap-12">
            {[...MAJOR_CUSTOMERS, ...MAJOR_CUSTOMERS].map((cust, idx) => (
              <CustomerLogoBadge
                key={`${cust.name}-${idx}`}
                name={cust.name}
                sector={cust.sector}
                logo={cust.logo}
                variant="marquee"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
