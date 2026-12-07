import React from 'react';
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
    <section className="border-b border-[#d8ccb8] bg-[#f4ede0] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#2b241d]">Our Products</h2>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-sm font-semibold text-[#6b4423] underline"
          >
            All Products
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col gap-4 border border-[#d8ccb8] bg-[#faf6ee] p-4 sm:flex-row"
            >
              {cat.heroImage && (
                <div className="flex h-28 w-full shrink-0 items-center justify-center border border-[#e2d8c5] bg-white p-2 sm:w-32">
                  <img
                    src={cat.heroImage}
                    alt={cat.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#2b241d]">{cat.name}</h3>
                  <p className="text-xs font-semibold text-[#6b4423]">{cat.rangeBadge}</p>
                  <p className="mt-1 text-xs text-[#574b3e]">{cat.summary}</p>
                </div>
                <div className="mt-3 flex gap-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="text-[#6b4423] underline"
                  >
                    Details ({cat.subProducts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(cat.name)}
                    className="text-[#3b3229] underline"
                  >
                    Request Quote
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
