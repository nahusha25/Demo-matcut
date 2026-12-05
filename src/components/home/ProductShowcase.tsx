import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../Header';
import { PRODUCT_CATEGORIES } from '../../data/products';

interface ProductShowcaseProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <section className="border-b border-gray-200 bg-[#f4f5f7] py-16 lg:py-20">
      <div className="container-x">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Product Portfolio
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-gray-900">
              8 Precision Tooling Divisions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1c4e80] hover:underline"
          >
            Browse Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean 4-Column Architectural Hairline Grid */}
        <div className="grid gap-px overflow-hidden rounded-xl border border-gray-300 bg-gray-300 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#f8fafc]"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#1c4e80]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold text-gray-500">
                    {cat.subProducts.length} Variants
                  </span>
                </div>

                <div className="my-5 flex h-36 items-center justify-center">
                  <img
                    src={cat.heroImage}
                    alt={cat.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1c4e80]">
                  {cat.rangeBadge}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-gray-900">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                  {cat.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => onNavigate('products', cat.slug)}
                  className="text-[#1c4e80] hover:underline"
                >
                  View Tools →
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote(cat.name)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
