import React, { useState } from 'react';
import { Award, Quote } from 'lucide-react';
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
              className="rounded-full bg-[#1c4e80] px-5 py-2 text-xs font-bold text-white hover:bg-[#153b61]"
            >
              Partner With Us
            </button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CUSTOMER_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6"
            >
              <div>
                <Quote className="mb-3 h-6 w-6 text-[#1c4e80]/40" />
                <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.author}</p>
                  <p className="text-xs text-gray-500">
                    {t.role} · {t.company}
                  </p>
                </div>
                <span className="rounded bg-[#f4f5f7] px-2.5 py-1 text-[11px] font-semibold text-[#1c4e80]">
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
    <section className="border-b border-gray-200 bg-[#f4f5f7] py-16">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Customer Testimonials
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
              Proven on Production Floors
            </h2>
            <div className="flex items-center gap-2 pt-2">
              {CUSTOMER_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`h-9 w-11 rounded-md font-mono text-xs font-bold transition-colors ${
                    idx === activeIdx
                      ? 'bg-[#1c4e80] text-white'
                      : 'border border-gray-300 bg-white text-gray-700 hover:border-[#1c4e80]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-xl border border-gray-200 bg-white p-8 sm:p-10">
              <Quote className="mb-4 h-8 w-8 text-[#1c4e80]/30" />
              <p className="text-lg leading-relaxed text-gray-800 sm:text-xl">
                "{current.quote}"
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    {current.author}
                  </p>
                  <p className="text-xs text-gray-500">
                    {current.role} · {current.company}
                  </p>
                </div>
                <span className="rounded-full bg-[#eef4fa] px-3 py-1 text-xs font-semibold text-[#1c4e80]">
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
