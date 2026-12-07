import React from 'react';
import { ShieldCheck, Wrench, Factory, ArrowUpRight } from 'lucide-react';
import { MatcutLogo } from './MatcutLogo';
import type { PageRoute } from './Header';
import { PRODUCT_CATEGORIES } from '../data/products';
import { COMPANY_INFO } from '../data/company';

interface FooterProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  return (
    <footer className="bg-matcut-steel-darker text-gray-300">
      <div className="container-x py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <MatcutLogo dark />
            <p className="text-sm leading-relaxed text-gray-300">
              Founded in {COMPANY_INFO.foundedYear} as {COMPANY_INFO.formerName} and rebranded to{' '}
              <strong className="text-white">{COMPANY_INFO.name}</strong> in{' '}
              {COMPANY_INFO.rebrandedYear}. Serving precision manufacturing across 23+ states in India.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-matcut-gold/40 bg-matcut-gold/10 px-3 py-1.5 text-xs font-semibold text-matcut-gold">
              <ShieldCheck className="h-4 w-4 text-matcut-gold" />
              {COMPANY_INFO.certification} Certified
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Our Products
            </h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', cat.slug)}
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                  >
                    <span>{cat.shortName}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Infrastructure */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services &amp; Plant
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-start gap-2 text-left text-slate-400 hover:text-white"
                >
                  <Wrench className="mt-1 h-3.5 w-3.5 shrink-0 text-[#d4a64a]" />
                  <span>Re-Lapping, Re-Tipping &amp; Re-Grinding</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('machinery')}
                  className="inline-flex items-start gap-2 text-left text-slate-400 hover:text-white"
                >
                  <Factory className="mt-1 h-3.5 w-3.5 shrink-0 text-[#d4a64a]" />
                  <span>Machinery &amp; Quality Lab (Zoller / ANCA / Fanuc)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sectors')}
                  className="text-slate-400 hover:text-white"
                >
                  Sectors We Cover
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-slate-400 hover:text-white"
                >
                  About Company &amp; Customers
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Inquiries */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Inquiries
            </h3>
            <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-[#d4a64a]">
                Business Hours
              </p>
              <p className="text-gray-300">{COMPANY_INFO.businessHours}</p>
              {COMPANY_INFO.phone && (
                <p className="text-xs text-gray-300">
                  Phone:{' '}
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-white hover:underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </p>
              )}
              {COMPANY_INFO.email && (
                <p className="text-xs text-gray-300">
                  Email:{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              )}
              {COMPANY_INFO.address && (
                <p className="text-xs text-gray-400">{COMPANY_INFO.address}</p>
              )}
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="w-full rounded-lg bg-[#d4a64a] px-3 py-2 text-center text-xs font-bold text-slate-950 transition-colors hover:bg-[#be9036]"
              >
                Send Tooling Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 pb-16 text-xs text-slate-400 sm:flex-row sm:pb-5 sm:pr-40">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>ISO 9001:2015 Certified · 28,500 sq.ft RCC Plant · 23+ States Served</p>
        </div>
      </div>
    </footer>
  );
};
