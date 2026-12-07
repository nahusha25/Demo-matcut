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
      <section className="border-b border-[#b8bec5] bg-[#dfe3e8] py-12">
        <div className="container-x">
          <h2 className="mb-6 text-2xl font-bold text-[#1e2126]">
            Company Overview
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[#b8bec5] bg-[#eceef1] p-4"
              >
                <p className="text-xs font-semibold uppercase text-[#4a4e54]">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1c4e80]">
                  {stat.value}
                </p>
                {stat.sublabel && (
                  <p className="mt-1 text-xs text-[#3b3f45]">{stat.sublabel}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#dfe3e8] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1e2126]">
            Sectors Which We Cover
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('sectors')}
            className="text-sm font-semibold text-[#1c4e80] underline"
          >
            View All Sectors
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS_LIST.map((sec) => (
            <div
              key={sec.id}
              className="border border-[#b8bec5] bg-[#eceef1] p-4"
            >
              <h3 className="text-sm font-bold text-[#1e2126]">{sec.name}</h3>
              <p className="mt-1 text-xs text-[#3b3f45]">{sec.toolingFocus}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#b8bec5] bg-[#1c4e80] p-6 text-white sm:flex-row sm:items-center">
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
              className="rounded bg-[#f4cb63] px-5 py-2.5 text-sm font-bold text-[#1e2126]"
            >
              Request Quote
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
