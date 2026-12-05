import React from 'react';
import { ArrowRight } from 'lucide-react';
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
    <section className="border-b border-gray-200 bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Tool Lifecycle &amp; Reconditioning
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-gray-900">
              Re-Lapping, Re-Tipping &amp; Re-Grinding
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1c4e80] hover:underline"
          >
            View Service Workflow
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Architectural Columns separated by 1px vertical hairline dividers */}
        <div className="grid divide-y divide-gray-200 border-y border-gray-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {SERVICES_LIST.map((srv, idx) => (
            <div
              key={srv.id}
              className="flex flex-col justify-between py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#1c4e80]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    {srv.tagline}
                  </span>
                </div>

                <div className="mb-6 flex h-44 items-center justify-center rounded-lg bg-[#f4f5f7] p-4">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <h3 className="text-xl font-extrabold text-gray-900">
                  {srv.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {srv.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(`${srv.name} Service`)}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1c4e80] hover:underline"
              >
                Book {srv.name} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
