import React from 'react';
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
  if (!SHOW_TESTIMONIALS || CUSTOMER_TESTIMONIALS.length === 0) {
    return null;
  }

  const isHome = variant === 'home';

  const cards = (
    <div className="grid gap-6 md:grid-cols-2">
      {CUSTOMER_TESTIMONIALS.map((t) => (
        <div
          key={t.id}
          className={`flex flex-col justify-between rounded-xl border p-6 ${
            isHome
              ? 'border-[#b8bec5] bg-[#dfe3e8]'
              : 'border-[#b8bec5] bg-[#eceef1] shadow-xs'
          }`}
        >
          <div>
            <Quote className="mb-3 h-6 w-6 text-[#1c4e80]/40" />
            <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
              "{t.quote}"
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-4">
            <div>
              <p className="text-sm font-bold text-gray-900">{t.author}</p>
              <p className="text-xs text-gray-500">
                {t.role} · {t.company}
              </p>
            </div>
            <span
              className={`rounded px-2.5 py-1 text-[11px] font-semibold text-[#1c4e80] ${
                isHome
                  ? 'border border-gray-200 bg-white'
                  : 'bg-[#eef4fa]'
              }`}
            >
              {t.productUsed}
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  if (!isHome) {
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
        {cards}
      </section>
    );
  }

  return (
    <section className="border-b border-[#b8bec5] bg-[#eceef1] py-16">
      <div className="container-x">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
            Customer Testimonials
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            What Production &amp; Tooling Teams Say
          </h2>
        </div>
        {cards}
      </div>
    </section>
  );
};
