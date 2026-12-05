import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, Layers, LayoutGrid, List, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, type ProductCategory, type SubProduct } from '../data/products';

interface ProductsPageProps {
  initialCategorySlug?: string;
  onOpenQuote: (prefillItem?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategorySlug = 'all',
  onOpenQuote,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialCategorySlug || 'all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [quickView, setQuickView] = useState<{
    category: ProductCategory;
    sub: SubProduct;
  } | null>(null);

  const visibleCategories = useMemo(() => {
    if (selectedSlug === 'all') return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter((c) => c.slug === selectedSlug);
  }, [selectedSlug]);

  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        {/* Header + View Mode Toggle */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
              MAT-CUT SOLUTIONS Catalogue
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Products
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
              Approximately 1,000 standard and custom-engineered cutting tools, tool holders, special gauges, and jigs &amp; fixtures—manufactured under ISO 9001:2015 quality control.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center rounded-lg border border-[#b8bec5] bg-[#eceef1] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#1c4e80] text-white'
                  : 'text-[#3b3f45] hover:text-[#1e2126]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Cards
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'table'
                  ? 'bg-[#1c4e80] text-white'
                  : 'text-[#3b3f45] hover:text-[#1e2126]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Spec Table
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSlug('all')}
            className={`rounded-md px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              selectedSlug === 'all'
                ? 'bg-[#1c4e80] text-white shadow-xs'
                : 'border border-[#b8bec5] bg-[#eceef1] text-[#1e2126] hover:border-[#1c4e80]'
            }`}
          >
            All Categories ({PRODUCT_CATEGORIES.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedSlug(cat.slug)}
              className={`rounded-md px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                selectedSlug === cat.slug
                  ? 'bg-[#1c4e80] text-white shadow-xs'
                  : 'border border-[#b8bec5] bg-[#eceef1] text-[#1e2126] hover:border-[#1c4e80]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Category Sections */}
        {viewMode === 'table' ? (
          <div className="overflow-hidden rounded-xl border border-[#b8bec5] bg-[#eceef1] shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#b8bec5] bg-[#1c4e80] text-xs font-bold uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Tool / Variant</th>
                    <th className="px-5 py-3.5">Specification / Range</th>
                    <th className="px-5 py-3.5">Applications</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c9ced4] text-xs sm:text-sm">
                  {visibleCategories.flatMap((cat) =>
                    cat.subProducts.map((sub) => (
                      <tr
                        key={`${cat.id}-${sub.name}`}
                        className="transition-colors hover:bg-[#dfe3e8]"
                      >
                        <td className="px-5 py-3.5 font-bold text-[#1c4e80]">
                          {cat.shortName}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[#1e2126]">
                          {sub.name}
                        </td>
                        <td className="px-5 py-3.5 text-[#3b3f45]">
                          {sub.spec || cat.rangeBadge}
                        </td>
                        <td className="px-5 py-3.5 text-[#4a4e54]">
                          {cat.applications.slice(0, 2).join(', ')}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setQuickView({ category: cat, sub })}
                              className="rounded border border-[#b8bec5] bg-white px-2.5 py-1 text-xs font-semibold text-[#1e2126] hover:border-[#1c4e80]"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenQuote(`${cat.shortName} — ${sub.name}`)}
                              className="rounded bg-[#1c4e80] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#153b61]"
                            >
                              Quote
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {visibleCategories.map((cat) => (
              <section
                key={cat.id}
                className="overflow-hidden rounded-2xl border border-[#b8bec5] bg-[#eceef1] shadow-xs"
              >
                <div className="border-b border-[#c9ced4] bg-[#dfe3e8] p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#dde9f5] px-2.5 py-1 text-xs font-bold text-[#153b61]">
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
                      className="shrink-0 rounded-xl bg-[#1c4e80] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#153b61]"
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
                      className="flex flex-col overflow-hidden rounded-xl border border-[#b8bec5] bg-white transition-shadow hover:shadow-md"
                    >
                      {sub.image && (
                        <div className="flex h-48 items-center justify-center border-b border-slate-100 bg-white p-4">
                          <img
                            src={sub.image}
                            alt={sub.name}
                            className="max-h-full max-w-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between bg-[#eceef1] p-4">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            {sub.name}
                          </h3>
                          {sub.spec && (
                            <p className="mt-1 text-xs text-slate-600">{sub.spec}</p>
                          )}
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQuickView({ category: cat, sub })}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#b8bec5] bg-white px-3 py-2 text-xs font-bold text-[#1e2126] hover:border-[#1c4e80]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Quick View
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenQuote(`${cat.shortName} — ${sub.name}`)}
                            className="flex-1 rounded-lg bg-[#1c4e80] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#153b61]"
                          >
                            Inquire
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Product Quick-View Modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setQuickView(null);
          }}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#b8bec5] bg-[#eceef1] shadow-2xl">
            <div className="flex items-center justify-between bg-[#1c4e80] px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f4cb63]">
                  {quickView.category.name}
                </p>
                <h3 className="text-lg font-extrabold">{quickView.sub.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close quick view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              {quickView.sub.image && (
                <div className="flex h-56 items-center justify-center rounded-xl border border-[#c9ced4] bg-white p-4">
                  <img
                    src={quickView.sub.image}
                    alt={quickView.sub.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
                  Specification
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1e2126]">
                  {quickView.sub.spec || quickView.category.rangeBadge}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4a4e54]">
                  {quickView.category.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickView.category.applications.map((a) => (
                  <span
                    key={a}
                    className="rounded border border-[#b8bec5] bg-[#dfe3e8] px-2.5 py-1 text-[11px] font-semibold text-[#1e2126]"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQuickView(null)}
                  className="rounded-lg border border-[#b8bec5] bg-white px-4 py-2 text-xs font-bold text-[#1e2126]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const item = `${quickView.category.shortName} — ${quickView.sub.name}`;
                    setQuickView(null);
                    onOpenQuote(item);
                  }}
                  className="rounded-lg bg-[#1c4e80] px-5 py-2 text-xs font-bold text-white hover:bg-[#153b61]"
                >
                  Request Quote for This Tool
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
