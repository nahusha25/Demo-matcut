import React, { useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { CUSTOMER_TESTIMONIALS, SHOW_TESTIMONIALS } from '../data/company';

interface TestimonialsGridProps {
  variant?: 'home' | 'about';
  onOpenQuote?: () => void;
}

export const TestimonialsGrid: React.FC<TestimonialsGridProps> = ({
  variant = 'home',
  onOpenQuote,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!SHOW_TESTIMONIALS || CUSTOMER_TESTIMONIALS.length === 0) {
    return null;
  }

  if (variant === 'about') {
    return (
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
              <Award className="h-4 w-4" />
              Client Voices
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              Customer Testimonials
            </h2>
          </div>
          {onOpenQuote && (
            <button
              type="button"
              onClick={onOpenQuote}
              className="rounded-xl bg-[#1c4e80] px-4 py-2 text-xs font-bold text-white hover:bg-[#153b61]"
            >
              Partner With Us
            </button>
          )}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {CUSTOMER_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-xl border border-[#b8bec5] bg-[#eceef1] p-6 shadow-xs"
            >
              <div>
                <Quote className="mb-3 h-6 w-6 text-[#1c4e80]/40" />
                <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#c9ced4] pt-4">
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.author}</p>
                  <p className="text-xs text-gray-500">
                    {t.role} · {t.company}
                  </p>
                </div>
                <span className="rounded bg-[#eef4fa] px-2.5 py-1 text-[11px] font-semibold text-[#1c4e80]">
                  {t.productUsed}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const current = CUSTOMER_TESTIMONIALS[activeIdx] || CUSTOMER_TESTIMONIALS[0];

  return (
    <section className="border-b border-[#b8bec5] bg-[#eceef1] py-16">
      <div className="container-x">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Customer Testimonials
            </p>
            <h2 className="text-2xl font-extrabold text-[#1e2126] sm:text-3xl">
              Verified on High-Volume Production Lines
            </h2>
            <p className="text-sm text-[#4a4e54]">
              Feedback from tooling engineers, quality leads, and manufacturing heads across India.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx(
                    (prev) =>
                      (prev - 1 + CUSTOMER_TESTIMONIALS.length) %
                      CUSTOMER_TESTIMONIALS.length
                  )
                }
                className="rounded-md border border-[#b8bec5] bg-[#dfe3e8] p-2 text-[#1e2126] hover:border-[#1c4e80] hover:bg-[#1c4e80] hover:text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) => (prev + 1) % CUSTOMER_TESTIMONIALS.length)
                }
                className="rounded-md border border-[#b8bec5] bg-[#dfe3e8] p-2 text-[#1e2126] hover:border-[#1c4e80] hover:bg-[#1c4e80] hover:text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1c4e80]">
                0{activeIdx + 1} / 0{CUSTOMER_TESTIMONIALS.length}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#153b61] bg-[#1c4e80] p-7 text-white shadow-lg sm:p-9">
              <Quote className="mb-4 h-8 w-8 text-[#f4cb63]" />
              <p className="text-base leading-relaxed text-white sm:text-lg">
                "{current.quote}"
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                <div>
                  <p className="text-sm font-extrabold text-[#f4cb63]">
                    {current.author}
                  </p>
                  <p className="text-xs text-gray-200">
                    {current.role} · {current.company}
                  </p>
                </div>
                <span className="rounded bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  {current.productUsed}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
