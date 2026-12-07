import React from 'react';
import { CUSTOMER_TESTIMONIALS, SHOW_TESTIMONIALS } from '../data/company';

interface TestimonialsGridProps {
  variant?: 'home' | 'about';
  onOpenQuote?: () => void;
}

export const TestimonialsGrid: React.FC<TestimonialsGridProps> = () => {
  if (!SHOW_TESTIMONIALS || CUSTOMER_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-[#d6cfc2] bg-[#faf8f2] py-12">
      <div className="container-x">
        <h2 className="mb-6 text-2xl font-bold text-[#1f2933]">
          Customer Testimonials
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {CUSTOMER_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="border border-[#d6cfc2] bg-[#f5f1e8] p-5"
            >
              <p className="text-sm text-[#2d3748]">"{t.quote}"</p>
              <div className="mt-4 border-t border-[#e2ddd2] pt-3 text-xs">
                <p className="font-bold text-[#1f2933]">{t.author}</p>
                <p className="text-[#64748b]">
                  {t.role} · {t.company} ({t.productUsed})
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
