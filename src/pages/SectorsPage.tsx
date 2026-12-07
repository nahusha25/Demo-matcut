import React from 'react';
import { ArrowRight, Factory } from 'lucide-react';
import { SECTORS_LIST } from '../data/sectors';

interface SectorsPageProps {
  onOpenQuote: (prefillItem?: string) => void;
}

export const SectorsPage: React.FC<SectorsPageProps> = ({ onOpenQuote }) => {
  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b4423]">
            Industry Applications
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Sectors Which We Cover
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
            Whether your business spans Automotive, Mold &amp; Die, Defence, Medical, Small Part Machining, Energy, Jewellery, Agriculture, or Aerospace—as long as quality Cutting Tools, Gauges, Fixtures, and Automation are required, MAT-CUT SOLUTIONS is ready to serve you.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS_LIST.map((sec) => (
            <div
              key={sec.id}
              className="flex flex-col justify-between rounded-2xl border border-[#d8ccb8] bg-[#faf6ee] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#9ab9db] hover:shadow-md"
            >
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4ede0] text-[#6b4423]">
                  <Factory className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">{sec.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sec.description}
                </p>
                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Recommended Tooling Focus
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {sec.toolingFocus}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(`${sec.name} Tooling`)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#6b4423] hover:text-[#523319]"
              >
                Request {sec.name} Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
