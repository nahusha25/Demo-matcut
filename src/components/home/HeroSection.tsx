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
    <section className="border-b border-[#b8bec5] bg-[#dfe3e8] py-12">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
            {COMPANY_INFO.name} · {COMPANY_INFO.certification}
          </p>
          <h1 className="text-3xl font-bold text-[#1e2126] sm:text-4xl">
            Quality Cutting Tools, Gauges, Fixtures &amp; Automation
          </h1>
          <p className="text-sm leading-relaxed text-[#3b3f45] sm:text-base">
            {COMPANY_INFO.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="rounded bg-[#1c4e80] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#153b61]"
            >
              View Products
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded border border-[#1c4e80] bg-white px-5 py-2.5 text-sm font-semibold text-[#1c4e80] hover:bg-[#eceef1]"
            >
              Send Inquiry
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="border border-[#b8bec5] bg-white p-2">
            <img
              src="/images/pdf/img_01_1807x820.jpg"
              alt="MAT-CUT SOLUTIONS Cutting Tools"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
