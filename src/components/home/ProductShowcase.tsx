import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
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
  const featuredCats = PRODUCT_CATEGORIES.slice(0, 2);
  const otherCats = PRODUCT_CATEGORIES.slice(2);

  return (
    <section className="bg-[#dfe3e8] py-16 lg:py-20">
      <div className="container-x">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Engineered Tooling Portfolio
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              8 Core Product Lines
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-600">
              Every service and product is guaranteed to be sold as advertised—manufactured across dedicated PCD, Carbide, Tool Holder, Gauges, and Fixture bays.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-[#1c4e80] hover:text-[#1c4e80]"
          >
            Open Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Top 2 Flagship Wide Cards */}
        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          {featuredCats.map((cat) => (
            <div
              key={cat.id}
              className="group grid overflow-hidden rounded-xl border border-[#b8bec5] bg-[#eceef1] transition-all hover:border-[#1c4e80] hover:shadow-lg sm:grid-cols-12"
            >
              <div className="flex items-center justify-center border-b border-gray-100 bg-white p-6 sm:col-span-5 sm:border-b-0 sm:border-r">
                <img
                  src={cat.heroImage}
                  alt={cat.name}
                  className="max-h-44 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <span className="inline-block rounded bg-[#eef4fa] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1c4e80]">
                    {cat.rangeBadge}
                  </span>
                  <h3 className="mt-2.5 text-xl font-extrabold text-gray-900">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    {cat.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cat.subProducts.slice(0, 4).map((s) => (
                      <span
                        key={s.name}
                        className="rounded border border-gray-200 bg-[#f3f4f6] px-2 py-0.5 text-[11px] font-medium text-gray-700"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1c4e80] hover:text-[#153b61]"
                  >
                    Explore {cat.subProducts.length} Tools
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(cat.name)}
                    className="rounded bg-[#1c4e80] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#153b61]"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Remaining 6 Categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherCats.map((cat) => (
            <div
              key={cat.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[#b8bec5] bg-[#eceef1] transition-all hover:-translate-y-0.5 hover:border-[#1c4e80] hover:shadow-md"
            >
              <div className="h-1 w-full bg-transparent transition-colors group-hover:bg-[#f4cb63]" />
              <div className="flex h-40 items-center justify-center border-b border-gray-100 bg-white p-4">
                <img
                  src={cat.heroImage}
                  alt={cat.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1c4e80]">
                  {cat.rangeBadge}
                </p>
                <h3 className="mt-1 text-base font-extrabold text-gray-900">
                  {cat.name}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-600">
                  {cat.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="text-xs font-bold text-[#1c4e80] hover:text-[#153b61]"
                  >
                    View Details ({cat.subProducts.length}) →
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(cat.name)}
                    className="text-xs font-semibold text-gray-600 hover:text-gray-900"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
