import React from 'react';
import type { PageRoute } from '../Header';
import { SERVICES_LIST } from '../../data/services';

interface ServicesOverviewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <section className="border-b border-[#d6cfc2] bg-[#f5f1e8] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1f2933]">Our Services</h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="text-sm font-semibold text-[#1d3557] underline"
          >
            Service Details
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {SERVICES_LIST.map((srv) => (
            <div
              key={srv.id}
              className="flex flex-col justify-between border border-[#d6cfc2] bg-[#faf8f2] p-4"
            >
              <div>
                {srv.image && (
                  <div className="mb-3 flex h-36 items-center justify-center border border-[#e2ddd2] bg-white p-2">
                    <img
                      src={srv.image}
                      alt={srv.name}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                )}
                <h3 className="text-base font-bold text-[#1f2933]">{srv.name}</h3>
                <p className="mt-1 text-xs text-[#4a5568]">{srv.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(`${srv.name} Service`)}
                className="mt-4 w-fit rounded border border-[#1d3557] bg-white px-3 py-1.5 text-xs font-semibold text-[#1d3557] hover:bg-[#1d3557] hover:text-white"
              >
                Inquire for {srv.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
