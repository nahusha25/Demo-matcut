import React from 'react';
import type { PageRoute } from '../Header';
import { COMPANY_INFO } from '../../data/company';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

const HERO_IMAGES = [
  {
    src: '/images/pdf/img_54_656x437.jpg',
    alt: 'BFW 5-Axis VMC Manufacturing Floor',
    caption: 'BFW 5-Axis VMC',
  },
  {
    src: '/images/pdf/img_48_598x724.jpg',
    alt: 'ANCA MX5 Linear 6-Axis CNC Grinder',
    caption: 'ANCA MX5 Linear',
  },
  {
    src: '/images/pdf/img_44_640x731.jpg',
    alt: 'FANUC Robocut Alpha-C400iB Wire EDM',
    caption: 'FANUC Robocut Wire EDM',
  },
  {
    src: '/images/pdf/img_59_850x960.jpg',
    alt: 'Zoller Smart Check 450 Metrology Lab',
    caption: 'Zoller Smart Check 450',
  },
  {
    src: '/images/pdf/img_46_640x720.jpg',
    alt: 'Okamoto ACC-450DXA Surface Grinder',
    caption: 'Okamoto Surface Grinder',
  },
  {
    src: '/images/pdf/img_55_697x709.jpg',
    alt: 'Nikon Optical Quality Lab',
    caption: 'Nikon Optical QC Lab',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <section className="border-b border-[#d6cfc2] bg-[#f5f1e8] py-8">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1d3557]">
            {COMPANY_INFO.name} · {COMPANY_INFO.certification}
          </p>
          <h1 className="text-3xl font-bold text-[#1f2933] sm:text-4xl">
            Quality Cutting Tools, Gauges, Fixtures &amp; Automation
          </h1>
          <p className="text-sm leading-relaxed text-[#4a5568] sm:text-base">
            {COMPANY_INFO.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="rounded bg-[#1d3557] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#142640]"
            >
              View Products
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded border border-[#1d3557] bg-white px-5 py-2.5 text-sm font-semibold text-[#1d3557] hover:bg-[#faf8f2]"
            >
              Send Inquiry
            </button>
          </div>
          <p className="border-t border-[#d6cfc2] pt-3 text-xs font-semibold text-[#4a5568]">
            Est. 2006 · ~1,000 Products · ~2,600 Customers · 23+ States · 28,500 sq.ft RCC Plant
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden border border-[#d6cfc2] bg-white p-2">
            <div className="relative overflow-hidden">
              <div className="animate-marquee gap-3">
                {[...HERO_IMAGES, ...HERO_IMAGES].map((img, idx) => (
                  <div
                    key={`${img.caption}-${idx}`}
                    className="w-64 shrink-0 overflow-hidden border border-[#e2ddd2] bg-[#faf8f2]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-56 w-full object-cover object-center"
                    />
                    <p className="px-2.5 py-1.5 text-center text-[11px] font-semibold text-[#1f2933]">
                      {img.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="pt-2 text-center text-xs font-medium text-[#4a5568]">
              MATCUT CNC Manufacturing Floor · 5-Axis VMC, ANCA, FANUC Robocut &amp; Zoller QC
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
