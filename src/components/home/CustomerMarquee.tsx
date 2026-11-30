import React from 'react';
import { MAJOR_CUSTOMERS } from '../../data/company';
import { CustomerLogoBadge } from '../CustomerLogoBadge';

export const CustomerMarquee: React.FC = () => {
  return (
    <section className="border-b border-gray-200 bg-white py-14">
      <div className="container-x">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700">
            OUR MAJOR CUSTOMERS
          </p>
          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Trusted by ~2,600+ industrial manufacturers across automotive, aerospace, electronics and defence
          </p>
        </div>

        <div className="relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee gap-10">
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
