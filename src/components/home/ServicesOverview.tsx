import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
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
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES_LIST[activeIdx] || SERVICES_LIST[0];

  return (
    <section className="border-b border-[#b8bec5] bg-[#eceef1] py-16">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Tool Lifecycle &amp; Reconditioning
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1e2126] sm:text-3xl">
              Re-Lapping, Re-Tipping &amp; Re-Grinding
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1c4e80] hover:underline"
          >
            Full Service Details
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 3-Tab Process Selector */}
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {SERVICES_LIST.map((srv, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#1c4e80] bg-[#1c4e80] text-white shadow-md'
                    : 'border-[#b8bec5] bg-[#dfe3e8] text-[#1e2126] hover:border-[#1c4e80]'
                }`}
              >
                <p
                  className={`font-['JetBrains_Mono',monospace] text-xs font-bold ${
                    active ? 'text-[#f4cb63]' : 'text-[#1c4e80]'
                  }`}
                >
                  0{idx + 1} · SERVICE
                </p>
                <p className="mt-1 text-lg font-extrabold">{srv.name}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    active ? 'text-gray-200' : 'text-[#4a4e54]'
                  }`}
                >
                  {srv.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Service Process Detail Card */}
        <div className="grid items-center gap-8 rounded-xl border border-[#b8bec5] bg-[#dfe3e8] p-6 sm:p-8 lg:grid-cols-12">
          {current.image && (
            <div className="flex h-56 items-center justify-center rounded-lg border border-[#c9ced4] bg-white p-4 lg:col-span-5">
              <img
                src={current.image}
                alt={current.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          )}

          <div className={`space-y-5 ${current.image ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
            <div>
              <h3 className="text-2xl font-extrabold text-[#1e2126]">
                {current.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3b3f45]">
                {current.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#c9ced4] bg-[#eceef1] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
                  3-Step Workflow
                </p>
                <ol className="space-y-1.5 text-xs text-[#1e2126]">
                  {current.processSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1c4e80] text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-[#c9ced4] bg-[#eceef1] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
                  Key Benefits
                </p>
                <ul className="space-y-1.5 text-xs text-[#1e2126]">
                  {current.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1c4e80]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote(`${current.name} Service`)}
              className="inline-flex items-center gap-2 rounded-md bg-[#1c4e80] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#153b61]"
            >
              <Wrench className="h-3.5 w-3.5 text-[#f4cb63]" />
              Schedule {current.name}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
