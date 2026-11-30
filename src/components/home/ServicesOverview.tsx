import React from 'react';
import { ArrowRight, Wrench } from 'lucide-react';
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
    <section className="bg-[#2a2d32] py-16 text-white">
      <div className="container-x">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f4cb63]">
              Tool Lifecycle &amp; Reconditioning
            </p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Re-Lapping, Re-Tipping &amp; Re-Grinding
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f4cb63] hover:underline"
          >
            View Service Workflow
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-white/10">
          {SERVICES_LIST.map((srv, idx) => (
            <div
              key={srv.id}
              className="grid items-center gap-8 py-8 first:pt-0 last:pb-0 lg:grid-cols-12"
            >
              <div className="flex items-center gap-4 lg:col-span-4">
                <span className="text-3xl font-extrabold text-white/20">
                  0{idx + 1}
                </span>
                <div className="h-24 w-36 shrink-0 overflow-hidden rounded bg-white p-2">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#f4cb63]">
                    {srv.tagline}
                  </p>
                  <h3 className="text-xl font-bold text-white">{srv.name}</h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-gray-300 lg:col-span-5">
                {srv.description}
              </p>

              <div className="flex lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenQuote(`${srv.name} Service`)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#f4cb63] px-4 py-2.5 text-xs font-bold text-[#f4cb63] transition-colors hover:bg-[#f4cb63] hover:text-[#1e2126]"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  Book {srv.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
