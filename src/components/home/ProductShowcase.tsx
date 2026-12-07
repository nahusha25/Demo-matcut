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
    <section className="border-b border-[#b8bec5] bg-[#dfe3e8] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1e2126]">Our Products</h2>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-sm font-semibold text-[#1c4e80] underline"
          >
            All Products
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col gap-4 border border-[#b8bec5] bg-[#eceef1] p-4 sm:flex-row"
            >
              <div className="flex h-28 w-full shrink-0 items-center justify-center border border-[#c9ced4] bg-white p-2 sm:w-32">
                <img
                  src={cat.heroImage}
                  alt={cat.name}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#1e2126]">{cat.name}</h3>
                  <p className="text-xs font-semibold text-[#1c4e80]">{cat.rangeBadge}</p>
                  <p className="mt-1 text-xs text-[#3b3f45]">{cat.summary}</p>
                </div>
                <div className="mt-3 flex gap-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="text-[#1c4e80] underline"
                  >
                    Details ({cat.subProducts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(cat.name)}
                    className="text-[#2a2d32] underline"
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
