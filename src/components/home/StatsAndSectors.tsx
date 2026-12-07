import React from 'react';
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
      <section className="border-b border-[#d6cfc2] bg-[#f5f1e8] py-12">
        <div className="container-x">
          <h2 className="mb-6 text-2xl font-bold text-[#1f2933]">
            Company Overview
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[#d6cfc2] bg-[#faf8f2] p-4"
              >
                <p className="text-xs font-semibold uppercase text-[#64748b]">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1d3557]">
                  {stat.value}
                </p>
                {stat.sublabel && (
                  <p className="mt-1 text-xs text-[#4a5568]">{stat.sublabel}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f5f1e8] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1f2933]">
            Sectors Which We Cover
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('sectors')}
            className="text-sm font-semibold text-[#1d3557] underline"
          >
            View All Sectors
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS_LIST.map((sec) => (
            <div
              key={sec.id}
              className="border border-[#d6cfc2] bg-[#faf8f2] p-4"
            >
              <h3 className="text-sm font-bold text-[#1f2933]">{sec.name}</h3>
              <p className="mt-1 text-xs text-[#4a5568]">{sec.toolingFocus}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#d6cfc2] bg-[#1d3557] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">
              Need a quote for custom tooling, gauges, or fixtures?
            </h3>
            <p className="text-xs text-blue-100">
              Send your specifications to our engineering team.
            </p>
          </div>
          {onOpenQuote && (
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded bg-[#d4a64a] px-5 py-2.5 text-sm font-bold text-[#1f2933]"
            >
              Request Quote
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
