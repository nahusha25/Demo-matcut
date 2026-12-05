import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../Header';
import { COMPANY_INFO } from '../../data/company';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <section className="border-b border-gray-200 bg-[#f4f5f7]">
      <div className="grid lg:min-h-[560px] lg:grid-cols-12">
        {/* Left 50%: Crisp Swiss Editorial Typography */}
        <div className="flex flex-col justify-between px-6 py-12 sm:px-10 lg:col-span-6 lg:px-16 lg:py-16">
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1c4e80]">
              {COMPANY_INFO.certification} Certified · Est. {COMPANY_INFO.foundedYear} (SV Tools)
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              Cutting Tools, Gauges &amp; Fixtures Built for{' '}
              <span className="text-[#1c4e80]">Production.</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-gray-600">
              Manufacturing PCD, Solid Carbide (Φ0.1–25 mm), HSS, CBN, Tool Holders, Special Gauges, and Jigs &amp; Fixtures across a ₹20 Cr, 28,500 sq.ft RCC facility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1c4e80] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#153b61]"
              >
                Explore Tooling Catalogue
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 rounded-full border border-gray-400 bg-white px-6 py-3.5 text-sm font-bold text-gray-900 transition-colors hover:border-[#1c4e80] hover:text-[#1c4e80]"
              >
                Request Technical Quote
              </button>
            </div>
          </div>

          {/* Bottom Clean Metric Strip */}
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-300 pt-6">
            <div>
              <p className="text-2xl font-extrabold text-[#1c4e80] sm:text-3xl">20+ Yrs</p>
              <p className="mt-0.5 text-xs font-medium text-gray-600">Founded 2006</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl">~1,000</p>
              <p className="mt-0.5 text-xs font-medium text-gray-600">Standard &amp; Custom SKUs</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl">2,600+</p>
              <p className="mt-0.5 text-xs font-medium text-gray-600">Customers · 23+ States</p>
            </div>
          </div>
        </div>

        {/* Right 50%: Full-Bleed Edge-to-Edge Studio Photography */}
        <div className="relative min-h-[340px] bg-[#1e2126] lg:col-span-6 lg:min-h-full">
          <img
            src="/images/hero-tools.jpg"
            alt="MAT-CUT SOLUTIONS Precision Cutting Tools"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#1e2126]/85 px-4 py-3 text-xs text-white backdrop-blur-md">
            <span className="font-bold text-[#f4cb63]">
              PCD · Solid Carbide Φ0.1–25 mm · HSS · CBN
            </span>
            <span className="text-gray-300">
              ANCA MX5 · FANUC Robocut · Zoller 450 QC
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
