import React from 'react';
import { Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  COMPANY_INFO,
  COMPANY_STATS,
  INFRASTRUCTURE_HIGHLIGHTS,
  MAJOR_CUSTOMERS,
} from '../data/company';
import { CustomerLogoBadge } from '../components/CustomerLogoBadge';

interface AboutPageProps {
  onOpenQuote: (prefillItem?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote }) => {
  return (
    <div className="py-10 lg:py-14">
      <div className="container-x space-y-14">
        {/* About Company (Page 2) */}
        <section className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f5f1e8] px-3 py-1 text-xs font-bold text-[#1d3557]">
              <ShieldCheck className="h-4 w-4" />
              {COMPANY_INFO.certification} Certified Company
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              About {COMPANY_INFO.name}
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              The company was founded in <strong>2006</strong> under the name of{' '}
              <strong>SV Tools</strong>. In <strong>2021</strong>, the company name was
              changed to <strong>MATCUT SOLUTIONS</strong>.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              With the realization that modern production lines need more than quality tools at reasonable prices, we assure every customer of dedicated technical support and a reliable standardized management system certified to{' '}
              <strong>ISO 9001:2015</strong>. We guarantee that all services and products provided are always sold as advertised.
            </p>

            <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                <span>
                  All-new machines installed across every department: PCD, Carbide &amp; Tool Holder, Gauges, and Fixture Sections.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                <span>
                  Nearly <strong>₹20 Cr</strong> invested in plant installation, building infrastructure, and precision CNC machinery.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                <span>
                  Construction area of <strong>1,750 sq.mtr</strong> and RCC construction area of <strong>28,500 sq.ft</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {INFRASTRUCTURE_HIGHLIGHTS.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-[#d6cfc2] bg-[#faf8f2] p-5 shadow-xs"
              >
                <Building2 className="mb-2 h-5 w-5 text-[#1d3557]" />
                <p className="text-2xl font-extrabold text-slate-900">{h.value}</p>
                <p className="text-xs font-bold text-[#1d3557]">{h.label}</p>
                {h.sublabel && (
                  <p className="mt-1 text-xs text-slate-500">{h.sublabel}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Company Overview Stats (Page 3) */}
        <section className="rounded-2xl bg-[#2d3748] p-8 text-white">
          <h2 className="mb-6 text-2xl font-extrabold">Company Overview</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {s.label}
                </p>
                <p className="mt-1.5 text-2xl font-extrabold text-[#d4a64a]">
                  {s.value}
                </p>
                {s.sublabel && (
                  <p className="mt-1 text-xs text-slate-300">{s.sublabel}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1d3557]">
                Long-Standing Partnerships
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Major Customers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded-xl bg-[#1d3557] px-4 py-2 text-xs font-bold text-white hover:bg-[#142640]"
            >
              Partner With Us
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {MAJOR_CUSTOMERS.map((c) => (
              <CustomerLogoBadge
                key={c.name}
                name={c.name}
                sector={c.sector}
                logo={c.logo}
                variant="grid"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
