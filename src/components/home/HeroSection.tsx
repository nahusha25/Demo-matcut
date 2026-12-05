import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { PageRoute } from '../Header';
import { COMPANY_INFO } from '../../data/company';
import { PRODUCT_CATEGORIES } from '../../data/products';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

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
        className="pointer-events-none absolute bottom-0 right-0 hidden h-56 w-56 bg-[#f4cb63] lg:block"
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

            {/* Tooling Line Direct Links (clean typographic grid, no pill clutter) */}
            <div className="border-t border-[#c9ced4] pt-4">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#4a4e54]">
                Manufacturing Divisions
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-4">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="text-left text-xs font-bold text-[#1e2126] transition-colors hover:text-[#1c4e80] hover:underline"
                  >
                    {cat.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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

          {/* Right Framed Studio Showcase over the Blue/Gold Geometry */}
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

              <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 bg-[#2a2d32] text-left sm:grid-cols-4 sm:divide-y-0">
                <div className="px-3.5 py-3">
                  <p className="font-['JetBrains_Mono',monospace] text-sm font-bold text-[#f4cb63]">
                    2006
                  </p>
                  <p className="text-[11px] text-gray-300">Established</p>
                </div>
                <div className="px-3.5 py-3">
                  <p className="font-['JetBrains_Mono',monospace] text-sm font-bold text-white">
                    ~1,000
                  </p>
                  <p className="text-[11px] text-gray-300">Products</p>
                </div>
                <div className="px-3.5 py-3">
                  <p className="font-['JetBrains_Mono',monospace] text-sm font-bold text-white">
                    60–70
                  </p>
                  <p className="text-[11px] text-gray-300">Specialists</p>
                </div>
                <div className="px-3.5 py-3">
                  <p className="font-['JetBrains_Mono',monospace] text-sm font-bold text-white">
                    23+ States
                  </p>
                  <p className="text-[11px] text-gray-300">Pan-India</p>
                </div>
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
    </section>
  );
};
