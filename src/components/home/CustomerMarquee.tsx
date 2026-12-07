import React from 'react';
import { MAJOR_CUSTOMERS } from '../../data/company';
import { CustomerLogoBadge } from '../CustomerLogoBadge';

export const CustomerMarquee: React.FC = () => {
  return (
    <section className="border-b border-[#d6cfc2] bg-[#faf8f2] py-7">
      <div className="container-x">
        <h2 className="mb-4 text-center text-lg font-bold uppercase tracking-wider text-[#1f2933]">
          Major Customers
        </h2>

        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#faf8f2] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#faf8f2] to-transparent" />
          <div className="animate-marquee gap-4">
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
