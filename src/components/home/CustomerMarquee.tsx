import React from 'react';
import { MAJOR_CUSTOMERS } from '../../data/company';
import { CustomerLogoBadge } from '../CustomerLogoBadge';

export const CustomerMarquee: React.FC = () => {
  return (
    <section className="border-b border-[#d8ccb8] bg-[#faf6ee] py-10">
      <div className="container-x">
        <h2 className="mb-6 text-center text-lg font-bold uppercase tracking-wider text-[#2b241d]">
          Major Customers
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {MAJOR_CUSTOMERS.map((cust) => (
            <CustomerLogoBadge
              key={cust.name}
              name={cust.name}
              sector={cust.sector}
              logo={cust.logo}
              variant="grid"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
