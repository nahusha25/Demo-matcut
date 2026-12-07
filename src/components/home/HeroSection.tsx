import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PageRoute } from '../Header';
import { COMPANY_INFO } from '../../data/company';

interface HeroSectionProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

const HERO_SLIDES = [
  {
    src: '/images/pdf/img_54_656x437.jpg',
    alt: 'BFW Agni+Bmv 45 TC 24 5-Axis VMC',
    eyebrow: 'TOOL HOLDER SECTION · BFW 5-AXIS VMC',
    headline: 'Quality Cutting Tools, Gauges, Fixtures & Automation',
    description:
      'Equipped with a BFW Agni+Bmv 45 TC 24 5-Axis VMC (U Cam, 800×500 mm table, A 360°, B -90+15°) for precision tool holders, boring bars, and custom fixtures.',
    caption: 'BFW Agni+Bmv 45 TC 24 (5-Axis VMC) · MATCUT Shop Floor',
  },
  {
    src: '/images/pdf/img_48_598x724.jpg',
    alt: 'ANCA MX5 Linear 6-Axis CNC Grinder',
    eyebrow: 'CARBIDE SECTION · ANCA MX5 LINEAR',
    headline: 'Solid Carbide Drills, Endmills & Cutters (Φ0.1–25 mm)',
    description:
      'Precision 6-axis CNC grinding on ANCA MX5 Linear, 4 Rollomatic, and Widma machines—handling facet, multi-facet, radial relief drill points, and multiple flutes.',
    caption: 'ANCA MX5 Linear · 6-Axis CNC Tool & Cutter Grinder',
  },
  {
    src: '/images/pdf/img_44_640x731.jpg',
    alt: 'FANUC Robocut Alpha-C400iB Wire EDM',
    eyebrow: 'PCD DEPARTMENT · FANUC ROBOCUT ALPHA-C400iB',
    headline: 'Poly-Crystalline Diamond (PCD) & CBN Tooling',
    description:
      'Submerged 5-axis Wire EDM with 0.2 mm wire and AWF2 auto wire feeding for precision profiling of PCD & CBN blanks, reamers, inserts, drills, and endmills.',
    caption: 'FANUC ROBOCUT Alpha-C400iB · Series 31i-WB Wire EDM',
  },
  {
    src: '/images/pdf/img_59_850x960.jpg',
    alt: 'Zoller Smart Check 450 Metrology Lab',
    eyebrow: 'QUALITY CHECK LAB · ZOLLER SMART CHECK 450',
    headline: 'ISO 9001:2015 Certified Tool Inspection & Metrology',
    description:
      'Every new and reconditioned tool is verified on our German Zoller smartCheck 450 pre-setter & measuring machine to guarantee micron-level accuracy.',
    caption: 'Zoller smartCheck 450 (Germany) · Automated Tool Inspection',
  },
  {
    src: '/images/pdf/img_46_640x720.jpg',
    alt: 'Okamoto ACC-450DXA Surface Grinder',
    eyebrow: 'PCD DEPARTMENT · OKAMOTO ACC-450DXA',
    headline: 'Tight-Tolerance 3-Axis Surface Grinding',
    description:
      'Full automatic 3-axis Okamoto ACC-450DXA (450×150 mm) surface grinder delivering flat, tight-tolerance finishes for PCD blanks, gauges, and special tooling.',
    caption: 'Okamoto ACC-450DXA · Full Automatic 3-Axis Surface Grinder',
  },
  {
    src: '/images/pdf/img_55_697x709.jpg',
    alt: 'Nikon Optical Quality Lab',
    eyebrow: 'QUALITY CHECK LAB · NIKON & KEYENCE METROLOGY',
    headline: 'Optical Edge & Profile Quality Assurance',
    description:
      'Backed by Nikon measuring microscopes, Nikon/Mitutoyo profile projectors, Keyence laser micrometers, and Angel fibre laser marking for full traceability.',
    caption: 'Nikon Optical Inspection & Quality Control Lab',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = HERO_SLIDES[activeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIdx]);

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="border-b border-[#d6cfc2] bg-[#f5f1e8] py-8">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Text dynamically updates with the active image */}
        <div key={activeIdx} className="animate-fade-in space-y-4 lg:col-span-6">
          <p className="border-l-4 border-[#d4a64a] pl-3 text-xs font-bold uppercase tracking-wider text-[#1d3557]">
            {COMPANY_INFO.name} · {current.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-[#1f2933] sm:text-4xl">
            {current.headline}
          </h1>
          <p className="min-h-[68px] text-sm leading-relaxed text-[#4a5568] sm:text-base">
            {current.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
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

        {/* Right: Manual Click + 3s Auto-Scroll Image Carousel */}
        <div
          className="lg:col-span-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden rounded-lg border border-[#d6cfc2] bg-[#faf8f2] shadow-sm">
            <div className="relative overflow-hidden bg-[#1f2933]">
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="animate-fade-in h-[290px] w-full object-cover object-center"
              />

              {/* Prev / Next Click Controls */}
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-md border border-white/25 bg-[#1d3557]/90 p-2 text-white shadow-md transition-colors hover:border-[#d4a64a] hover:bg-[#142640]"
                aria-label="Previous plant image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-white/25 bg-[#1d3557]/90 p-2 text-white shadow-md transition-colors hover:border-[#d4a64a] hover:bg-[#142640]"
                aria-label="Next plant image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <span className="absolute right-3 top-3 rounded bg-[#1d3557]/90 px-2.5 py-1 text-[11px] font-bold text-[#d4a64a]">
                {activeIdx + 1} / {HERO_SLIDES.length}
              </span>
            </div>

            {/* Deep Navy Caption Footer + Brass Dots */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1d3557] px-4 py-3 text-white">
              <p className="text-xs font-semibold text-white">
                {current.caption}
              </p>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.caption}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Show ${s.caption}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIdx
                        ? 'w-6 bg-[#d4a64a]'
                        : 'w-2 bg-white/35 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
