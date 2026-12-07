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
    <section className="border-b border-[#b8bec5] bg-[#eceef1] py-12">
      <div className="container-x">
        <h2 className="mb-6 text-2xl font-bold text-[#1e2126]">
          Customer Testimonials
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {CUSTOMER_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="border border-[#b8bec5] bg-[#dfe3e8] p-5"
            >
              <p className="text-sm text-[#2a2d32]">"{t.quote}"</p>
              <div className="mt-4 border-t border-[#c9ced4] pt-3 text-xs">
                <p className="font-bold text-[#1e2126]">{t.author}</p>
                <p className="text-[#4a4e54]">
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
