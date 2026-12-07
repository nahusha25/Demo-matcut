import React from 'react';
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
    <section className="border-b border-[#d8ccb8] bg-[#f4ede0] py-12">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b4423]">
            {COMPANY_INFO.name} · {COMPANY_INFO.certification}
          </p>
          <h1 className="text-3xl font-bold text-[#2b241d] sm:text-4xl">
            Quality Cutting Tools, Gauges, Fixtures &amp; Automation
          </h1>
          <p className="text-sm leading-relaxed text-[#574b3e] sm:text-base">
            {COMPANY_INFO.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="rounded bg-[#6b4423] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#523319]"
            >
              View Products
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded border border-[#6b4423] bg-white px-5 py-2.5 text-sm font-semibold text-[#6b4423] hover:bg-[#faf6ee]"
            >
              Send Inquiry
            </button>
          </div>
          <p className="border-t border-[#d8ccb8] pt-3 text-xs font-semibold text-[#574b3e]">
            Est. 2006 · ~1,000 Products · ~2,600 Customers · 23+ States · 28,500 sq.ft RCC Plant
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="border border-[#d8ccb8] bg-white p-2">
            <img
              src="/images/pdf/img_54_656x437.jpg"
              alt="MATCUT SOLUTIONS CNC Manufacturing Floor"
              className="max-h-[340px] w-full object-cover object-center"
            />
            <p className="pt-2 text-center text-xs font-medium text-[#574b3e]">
              MATCUT CNC Manufacturing Floor · 5-Axis VMC, ANCA &amp; FANUC Robocut Bays
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
