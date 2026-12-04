import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { PageRoute } from '../Header';
import { COMPANY_STATS } from '../../data/company';
import { SECTORS_LIST } from '../../data/sectors';

interface StatsAndSectorsProps {
  section: 'stats' | 'sectors';
  onNavigate: (page: PageRoute) => void;
  onOpenQuote?: (prefillItem?: string) => void;
}

export const StatsAndSectors: React.FC<StatsAndSectorsProps> = ({
  section,
  onNavigate,
  onOpenQuote,
}) => {
  if (section === 'stats') {
    return (
      <section className="border-b border-[#b8bec5] bg-[#dfe3e8] py-14">
        <div className="container-x">
          <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1c4e80]">
                Company Overview
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                Proven Industrial Scale Since 2006
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-sm font-semibold text-[#1c4e80] hover:text-[#153b61]"
            >
              Read Company Story →
            </button>
          </div>

          <div className="grid divide-y divide-gray-300 border-y border-gray-300 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-6">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-6 first:pl-0 last:pr-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-extrabold text-[#1c4e80]">
                  {stat.value}
                </p>
                {stat.sublabel && (
                  <p className="mt-1 text-xs text-gray-600">{stat.sublabel}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#dfe3e8] py-16">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Industries Served
            </p>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Sectors Which We Cover
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('sectors')}
            className="text-sm font-semibold text-[#1c4e80] hover:text-[#153b61]"
          >
            Explore all sectors →
          </button>
        </div>

        <div className="grid divide-y divide-gray-200 border-y border-gray-200 md:grid-cols-2 md:divide-x">
          {SECTORS_LIST.map((sec) => (
            <div
              key={sec.id}
              className="flex items-start justify-between gap-4 px-4 py-4 transition-colors hover:bg-[#f3f4f6]"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1c4e80]" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{sec.name}</h3>
                  <p className="mt-0.5 text-xs text-gray-600">{sec.toolingFocus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl bg-[#1e2126] p-8 text-white md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f4cb63]">
              Custom Tooling &amp; Reconditioning
            </p>
            <h3 className="text-xl font-extrabold sm:text-2xl">
              Need a custom PCD, Carbide, Gauge, or Fixture drawing quoted?
            </h3>
            <p className="text-sm text-gray-300">
              Share your part drawing or tool specification and our engineers will respond with a technical proposal.
            </p>
          </div>
          {onOpenQuote && (
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="shrink-0 rounded-md bg-[#f4cb63] px-6 py-3.5 text-sm font-extrabold text-[#1e2126] transition-colors hover:bg-[#e5b53c]"
            >
              Request a Quote
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
