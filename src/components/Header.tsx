import React, { useMemo, useState } from 'react';
import { Clock, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { MatcutLogo } from './MatcutLogo';
import { PRODUCT_CATEGORIES } from '../data/products';
import { DEPARTMENT_MACHINES } from '../data/machinery';
import { SERVICES_LIST } from '../data/services';
import { COMPANY_INFO } from '../data/company';

export type PageRoute =
  | 'home'
  | 'products'
  | 'services'
  | 'machinery'
  | 'sectors'
  | 'about'
  | 'contact';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'machinery', label: 'Machinery & QC' },
  { id: 'sectors', label: 'Sectors' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenQuote,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results: {
      title: string;
      subtitle: string;
      type: 'Product' | 'Service' | 'Machine';
      action: () => void;
    }[] = [];

    for (const cat of PRODUCT_CATEGORIES) {
      if (
        cat.name.toLowerCase().includes(q) ||
        cat.rangeBadge.toLowerCase().includes(q) ||
        cat.summary.toLowerCase().includes(q)
      ) {
        results.push({
          title: cat.name,
          subtitle: cat.rangeBadge,
          type: 'Product',
          action: () => onNavigate('products', cat.slug),
        });
      }
      for (const sub of cat.subProducts) {
        if (
          sub.name.toLowerCase().includes(q) ||
          (sub.spec && sub.spec.toLowerCase().includes(q))
        ) {
          results.push({
            title: sub.name,
            subtitle: `${cat.shortName} · ${sub.spec ?? ''}`,
            type: 'Product',
            action: () => onNavigate('products', cat.slug),
          });
        }
      }
    }

    for (const srv of SERVICES_LIST) {
      if (
        srv.name.toLowerCase().includes(q) ||
        srv.tagline.toLowerCase().includes(q)
      ) {
        results.push({
          title: srv.name,
          subtitle: srv.tagline,
          type: 'Service',
          action: () => onNavigate('services'),
        });
      }
    }

    for (const m of DEPARTMENT_MACHINES) {
      if (
        m.name.toLowerCase().includes(q) ||
        m.model.toLowerCase().includes(q) ||
        (m.make && m.make.toLowerCase().includes(q))
      ) {
        results.push({
          title: m.name,
          subtitle: m.model,
          type: 'Machine',
          action: () => onNavigate('machinery'),
        });
      }
    }

    return results.slice(0, 7);
  }, [searchQuery, onNavigate]);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#eceef1] shadow-xs">
      {/* Top Utility Bar */}
      <div className="hidden border-b border-white/10 bg-[#2a2d32] text-gray-200 lg:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-[#f4cb63]" />
            <span>
              {COMPANY_INFO.certification} Certified · Precision Tooling Manufacturer Since {COMPANY_INFO.foundedYear}
            </span>
          </p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#f4cb63]" />
              {COMPANY_INFO.businessHours}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-medium text-white transition-colors hover:text-[#f4cb63]"
            >
              Contact &amp; Inquiry
            </button>
          </div>
        </div>
      </div>

      {/* Row 1: Logo | Search Bar | Request Quote */}
      <div className="border-b border-[#c9ced4] bg-[#eceef1]">
        <div className="container-x flex min-h-[68px] items-center justify-between gap-4 py-2.5 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="shrink-0 text-left focus:outline-none"
            aria-label="MAT-CUT SOLUTIONS Home"
          >
            <MatcutLogo />
          </button>

          {/* Centered Search Bar with SEARCH button */}
          <div className="relative mx-auto hidden w-full max-w-2xl lg:block">
            <div className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white pl-3.5 pr-1.5 py-1.5 transition-colors focus-within:border-[#1c4e80]">
              <Search className="h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search PCD, Solid Carbide (Φ0.1–25mm), HSS, ANCA, Zoller..."
                className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (searchResults.length > 0) {
                    searchResults[0].action();
                    setSearchQuery('');
                  } else {
                    onNavigate('products');
                  }
                }}
                className="shrink-0 rounded-md bg-[#1c4e80] px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#153b61]"
              >
                Search
              </button>
            </div>

            {searchFocused && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-gray-100">
                    {searchResults.map((item, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            item.action();
                            setSearchQuery('');
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 rounded bg-[#eef4fa] px-2 py-0.5 text-[11px] font-semibold text-[#1c4e80]">
                            {item.type}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    No tools or machines match "{searchQuery}" — try a diameter (0.1–25 mm), material (PCD, CBN, HSS), or machine (ANCA, Zoller).
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right CTA + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="rounded-lg bg-[#1c4e80] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#153b61]"
            >
              Request Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Horizontal Navigation Bar */}
      <div className="hidden border-b border-[#c9ced4] bg-[#dfe3e8] lg:block">
        <div className="container-x flex h-12 items-center justify-between">
          <nav className="flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#1c4e80] font-semibold text-[#1c4e80]'
                      : 'border-transparent text-gray-700 hover:text-[#1c4e80]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <span className="text-xs font-medium text-gray-500">
            ISO 9001:2015 · 28,500 sq.ft RCC Plant
          </span>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or machines..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>
          {searchQuery.trim() && searchResults.length > 0 && (
            <div className="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-2">
              {searchResults.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    item.action();
                    setMobileOpen(false);
                    setSearchQuery('');
                  }}
                  className="block w-full rounded px-2.5 py-1.5 text-left text-sm hover:bg-white"
                >
                  <span className="font-semibold text-gray-900">{item.title}</span>{' '}
                  <span className="text-xs text-gray-500">({item.type})</span>
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-md px-3 py-2 text-left text-sm font-medium ${
                  currentPage === item.id
                    ? 'bg-[#eef4fa] font-semibold text-[#1c4e80]'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
