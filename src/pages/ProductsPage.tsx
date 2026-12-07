import React, { useMemo, useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';

interface ProductsPageProps {
  initialCategorySlug?: string;
  onOpenQuote: (prefillItem?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategorySlug = 'all',
  onOpenQuote,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialCategorySlug || 'all');

  const visibleCategories = useMemo(() => {
    if (selectedSlug === 'all') return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter((c) => c.slug === selectedSlug);
  }, [selectedSlug]);

  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b4423]">
            MATCUT SOLUTIONS Catalogue
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Our Products
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
            Approximately 1,000 standard and custom-engineered cutting tools, tool holders, special gauges, and jigs &amp; fixtures—manufactured under ISO 9001:2015 quality control.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSlug('all')}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              selectedSlug === 'all'
                ? 'bg-[#6b4423] text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories ({PRODUCT_CATEGORIES.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedSlug(cat.slug)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                selectedSlug === cat.slug
                  ? 'bg-[#6b4423] text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Category Sections */}
        <div className="space-y-12">
          {visibleCategories.map((cat) => (
            <section
              key={cat.id}
              className="overflow-hidden rounded-2xl border border-[#d8ccb8] bg-[#faf6ee] shadow-xs"
            >
              <div className="border-b border-slate-200 bg-[#f4ede0] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#ede3d0] px-2.5 py-1 text-xs font-bold text-[#523319]">
                      <Layers className="h-3.5 w-3.5" />
                      {cat.rangeBadge}
                    </span>
                    <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                      {cat.name}
                    </h2>
                    <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
                      {cat.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(cat.name)}
                    className="shrink-0 rounded-xl bg-[#6b4423] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#523319]"
                  >
                    Request Quote
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sub-Products Grid */}
              <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-8">
                {cat.subProducts.map((sub) => (
                  <div
                    key={sub.name}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#d8ccb8] bg-[#faf6ee] transition-shadow hover:shadow-md"
                  >
                    {sub.image && (
                      <div className="flex h-48 items-center justify-center border-b border-slate-100 bg-slate-50 p-4">
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {sub.name}
                        </h3>
                        {sub.spec && (
                          <p className="mt-1 text-xs text-slate-600">{sub.spec}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(`${cat.shortName} — ${sub.name}`)}
                        className="mt-4 w-full rounded-lg border border-[#c4d7eb] bg-[#f4ede0] px-3 py-2 text-xs font-bold text-[#523319] transition-colors hover:bg-[#6b4423] hover:text-white"
                      >
                        Inquire for {sub.name}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
