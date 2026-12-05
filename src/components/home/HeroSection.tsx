import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { PageRoute } from '../Header';
import { COMPANY_INFO } from '../../data/company';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

const HERO_STATS = [
  {
    value: '2006',
    label: 'YEAR FOUNDED',
    sublabel: 'As SV Tools (Rebranded 2021)',
    highlight: true,
  },
  {
    value: '~1,000',
    label: 'PRODUCTS',
    sublabel: 'Precision Tooling SKUs',
  },
  {
    value: '~2,600',
    label: 'CUSTOMERS',
    sublabel: 'Industrial Clients Served',
  },
  {
    value: '60–70',
    label: 'EMPLOYEES',
    sublabel: 'Skilled Engineers & Technicians',
  },
  {
    value: '23+ States',
    label: 'STATES COVERED',
    sublabel: 'Pan-India Supply Network',
  },
  {
    value: '28,500 sq.ft',
    label: 'PLANT AREA',
    sublabel: '1,750 sq.mtr RCC Construction',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#b8bec5] bg-[#eceef1]">
      {/* Right-side MATCUT Cover Architectural Accent */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] bg-[#1c4e80] lg:block"
        style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-16 right-0 hidden h-52 w-52 bg-[#f4cb63] lg:block"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />

      <div className="container-x relative py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Light-Steel Editorial Column */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 border-l-4 border-[#1c4e80] pl-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1c4e80]">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {COMPANY_INFO.certification} Certified · SV Tools (2006) → MATCUT SOLUTIONS
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2126] sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
              Precision Cutting Tools, Gauges &amp; Fixtures Built to{' '}
              <span className="text-[#1c4e80]">Plant-Floor Tolerances.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#3b3f45] sm:text-base">
              Serving <strong>~2,600 customers</strong> across <strong>23+ Indian states</strong> with ~1,000 standard and custom tools—backed by ₹20 Cr in all-new CNC machinery across a 28,500 sq.ft RCC facility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 rounded-md bg-[#1c4e80] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#153b61]"
              >
                Explore Interactive Catalogue
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#1c4e80] bg-transparent px-5 py-2.5 text-sm font-bold text-[#1c4e80] transition-colors hover:bg-[#1c4e80] hover:text-white"
              >
                Request Quote
              </button>
            </div>
          </div>

          {/* Right Framed Studio Showcase */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#153b61] bg-[#1e2126] shadow-2xl">
              <div className="relative">
                <img
                  src="/images/hero-tools.jpg"
                  alt="MATCUT SOLUTIONS Precision Cutting Tools"
                  className="h-64 w-full object-cover object-center sm:h-80"
                />
                <span className="absolute left-4 top-4 rounded bg-[#f4cb63] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1e2126]">
                  Φ0.1 – 25 mm Carbide &amp; PCD
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-end gap-4 text-xs font-semibold text-[#1e2126] lg:text-white">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#f4cb63]" />
                All products sold as advertised
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#f4cb63]" />
                Zoller 450 &amp; Nikon QC
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width MATCUT Blue 6-Column Overview Bar */}
      <div className="relative border-t border-[#153b61] bg-[#1c4e80] text-white">
        <div className="container-x grid grid-cols-2 divide-x divide-y divide-white/15 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-4 sm:px-5">
              <p
                className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                  stat.highlight ? 'text-[#f4cb63]' : 'text-white'
                }`}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[11px] text-blue-200/85">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
