import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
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
    <section className="relative overflow-hidden bg-[#1e2126] text-white">
      {/* Subtle MAT-CUT Tooling Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/pdf/img_48_598x724.jpg"
          alt=""
          className="h-full w-full scale-105 object-cover object-center opacity-15 grayscale"
        />
        <div className="absolute inset-0 bg-[#1e2126]/88" />
      </div>

      {/* Precision CAD Blueprint Grid */}
      <div className="bg-cad-grid absolute inset-0" />

      {/* Diagonal Gold & Steel-Grey Architectural Geometry */}
      <svg
        className="pointer-events-none absolute -right-16 top-0 h-full w-[520px] opacity-20"
        viewBox="0 0 500 600"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="180,0 500,0 500,600 40,600" fill="#9ca0a5" fillOpacity="0.14" />
        <polygon points="330,220 500,220 500,600 210,600" fill="#1c4e80" fillOpacity="0.35" />
        <polygon points="410,330 500,330 500,520 350,520" fill="#f4cb63" fillOpacity="0.4" />
      </svg>

      <div className="container-x relative py-14 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 border-l-2 border-[#f4cb63] pl-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f4cb63]">
              <ShieldCheck className="h-4 w-4" />
              <span>{COMPANY_INFO.certification} Certified · Est. 2006</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              Engineered for{' '}
              <span className="text-[#f4cb63]">Micron-Level</span>{' '}
              Precision.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
              From <strong className="text-white">SV Tools (2006)</strong> to{' '}
              <strong className="text-white">MAT-CUT SOLUTIONS</strong>—we manufacture PCD, Solid Carbide (Φ0.1–25 mm), HSS, CBN, Tool Holders, Special Gauges &amp; Fixtures backed by a ₹20 Cr CNC facility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 rounded-md bg-[#f4cb63] px-6 py-3.5 text-sm font-extrabold text-[#1e2126] shadow-lg transition-all hover:bg-[#e5b53c]"
              >
                Explore 8 Product Lines
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#f4cb63] hover:text-[#f4cb63]"
              >
                Request Technical Quote
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs">
              <div>
                <p className="font-bold text-[#f4cb63]">Φ0.1 – 25 mm</p>
                <p className="mt-0.5 text-gray-400">Solid Carbide Range</p>
              </div>
              <div>
                <p className="font-bold text-white">28,500 sq.ft</p>
                <p className="mt-0.5 text-gray-400">RCC Plant Facility</p>
              </div>
              <div>
                <p className="font-bold text-white">Zoller 450 QC</p>
                <p className="mt-0.5 text-gray-400">100% Optical Check</p>
              </div>
            </div>
          </div>

          {/* Right: Studio Precision Tooling Showcase */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#181b1f] shadow-2xl">
              <div className="relative overflow-hidden bg-[#181b1f]">
                <img
                  src="/images/hero-tools.jpg"
                  alt="MAT-CUT SOLUTIONS Precision Cutting Tools"
                  className="h-64 w-full object-cover object-center sm:h-80"
                />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_45px_rgba(24,27,31,0.55)]" />
                <span className="absolute right-4 top-4 rounded bg-[#f4cb63] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1e2126]">
                  ISO 9001:2015
                </span>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#22252a] text-center">
                <div className="px-3 py-3.5">
                  <p className="text-xs font-bold text-[#f4cb63]">PCD &amp; CBN</p>
                  <p className="mt-0.5 text-[11px] text-gray-400">Wire EDM Profiled</p>
                </div>
                <div className="px-3 py-3.5">
                  <p className="text-xs font-bold text-white">Solid Carbide</p>
                  <p className="mt-0.5 text-[11px] text-gray-400">Φ0.1 mm – 25 mm</p>
                </div>
                <div className="px-3 py-3.5">
                  <p className="text-xs font-bold text-white">Gauges &amp; Fixtures</p>
                  <p className="mt-0.5 text-[11px] text-gray-400">5-Axis &amp; Zoller QC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored 4-Column Metric Bar */}
      <div className="border-t border-white/10 bg-[#181b1f]">
        <div className="container-x grid grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
          <div className="px-4 py-5 sm:px-6">
            <p className="text-2xl font-extrabold text-[#f4cb63]">20+ Years</p>
            <p className="mt-0.5 text-xs text-gray-400">Founded 2006 (SV Tools → MAT-CUT)</p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <p className="text-2xl font-extrabold text-white">~1,000 Products</p>
            <p className="mt-0.5 text-xs text-gray-400">PCD, Carbide, HSS, CBN, Gauges</p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <p className="text-2xl font-extrabold text-white">~2,600 Customers</p>
            <p className="mt-0.5 text-xs text-gray-400">Across 23+ Indian States</p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <p className="text-2xl font-extrabold text-white">₹20 Cr Plant</p>
            <p className="mt-0.5 text-xs text-gray-400">1,750 sq.mtr / 28,500 sq.ft RCC</p>
          </div>
        </div>
      </div>
    </section>
  );
};
