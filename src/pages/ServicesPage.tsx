import React from 'react';
import { CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import { SERVICES_LIST } from '../data/services';

interface ServicesPageProps {
  onOpenQuote: (prefillItem?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1d3557]">
            Tool Reconditioning &amp; Technical Support
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Our Services
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
            Modern production lines need more than quality tools at reasonable prices—we back every customer with technical support, ISO 9001:2015 standardized management, and precision Re-Lapping, Re-Tipping, and Re-Grinding services.
          </p>
        </div>

        <div className="space-y-8">
          {SERVICES_LIST.map((srv, idx) => (
            <div
              key={srv.id}
              className="grid items-center gap-8 overflow-hidden rounded-2xl border border-[#d6cfc2] bg-[#faf8f2] p-6 shadow-xs lg:grid-cols-12 lg:p-8"
            >
              {srv.image && (
                <div
                  className={`flex h-64 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-4 lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}

              <div className={`space-y-4 ${srv.image ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
                <div className="inline-flex items-center gap-2 rounded-md bg-[#f5f1e8] px-2.5 py-1 text-xs font-bold text-[#1d3557]">
                  <Wrench className="h-3.5 w-3.5" />
                  {srv.tagline}
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">{srv.name}</h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {srv.description}
                </p>

                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                      Process Workflow
                    </h3>
                    <ol className="space-y-1.5 text-xs text-slate-700">
                      {srv.processSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1d3557] text-[10px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                      Key Benefits
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {srv.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(`${srv.name} Service`)}
                    className="rounded-xl bg-[#1d3557] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#142640]"
                  >
                    Request {srv.name} Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ISO Guarantee Box */}
        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-[#c4d7eb] bg-[#f5f1e8]/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#1d3557]" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                ISO 9001:2015 Certified Quality Assurance
              </h3>
              <p className="text-sm text-slate-600">
                Every re-lapped, re-tipped, or re-ground tool undergoes Zoller Smart Check 450 &amp; Nikon optical inspection before dispatch.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Tool Reconditioning Program')}
            className="shrink-0 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-[#1d3557]"
          >
            Start Reconditioning Trial
          </button>
        </div>
      </div>
    </div>
  );
};
