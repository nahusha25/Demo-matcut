import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
  const [selectedId, setSelectedId] = useState(PRODUCT_CATEGORIES[0].id);
  const activeCat =
    PRODUCT_CATEGORIES.find((c) => c.id === selectedId) || PRODUCT_CATEGORIES[0];

  return (
    <section className="bg-[#dfe3e8] py-16 lg:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              Interactive Tooling Explorer
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1e2126] sm:text-3xl">
              Browse Our 8 Product Divisions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1c4e80] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#153b61] sm:text-sm"
          >
            Open Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Split-Pane Explorer (Vertical Category Selector + Live Detail Stage) */}
        <div className="grid overflow-hidden rounded-xl border border-[#b8bec5] bg-[#eceef1] shadow-sm lg:grid-cols-12">
          {/* Left Category Selector Rail */}
          <div className="divide-y divide-[#c9ced4] border-b border-[#b8bec5] bg-[#d5d9df] lg:col-span-4 lg:border-b-0 lg:border-r">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const active = cat.id === activeCat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                    active
                      ? 'border-l-4 border-[#f4cb63] bg-[#1c4e80] text-white'
                      : 'text-[#1e2126] hover:bg-[#eceef1]'
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <p
                      className={`font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-wider ${
                        active ? 'text-[#f4cb63]' : 'text-[#1c4e80]'
                      }`}
                    >
                      0{idx + 1} · {cat.subProducts.length} Variants
                    </p>
                    <p className="truncate text-sm font-extrabold">{cat.name}</p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#f4cb63]' : 'text-[#4a4e54]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Preview Stage */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#c9ced4] pb-5">
                <div>
                  <span className="inline-block rounded bg-[#1c4e80] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f4cb63]">
                    {activeCat.rangeBadge}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#1e2126]">
                    {activeCat.name}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#3b3f45]">
                    {activeCat.description}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', activeCat.slug)}
                    className="rounded-md border border-[#1c4e80] px-3.5 py-2 text-xs font-bold text-[#1c4e80] hover:bg-[#1c4e80] hover:text-white"
                  >
                    Full Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(activeCat.name)}
                    className="rounded-md bg-[#f4cb63] px-3.5 py-2 text-xs font-extrabold text-[#1e2126] hover:bg-[#e5b53c]"
                  >
                    Quote {activeCat.shortName}
                  </button>
                </div>
              </div>

              {/* Sub-Products Grid inside Stage */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {activeCat.subProducts.map((sub) => (
                  <div
                    key={sub.name}
                    className="flex flex-col overflow-hidden rounded-lg border border-[#b8bec5] bg-white"
                  >
                    {sub.image && (
                      <div className="flex h-32 items-center justify-center border-b border-gray-100 p-3">
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between bg-[#eceef1] p-3.5">
                      <div>
                        <p className="text-xs font-extrabold text-[#1e2126]">
                          {sub.name}
                        </p>
                        {sub.spec && (
                          <p className="mt-1 text-[11px] text-[#4a4e54]">
                            {sub.spec}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuote(`${activeCat.shortName} — ${sub.name}`)
                        }
                        className="mt-3 text-left text-[11px] font-bold text-[#1c4e80] hover:underline"
                      >
                        Inquire →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications Footer */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#c9ced4] pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4a4e54]">
                Key Applications:
              </span>
              {activeCat.applications.map((app) => (
                <span
                  key={app}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e2126]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1c4e80]" />
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
