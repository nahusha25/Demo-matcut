import React, { useMemo, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { MatcutLogo } from './MatcutLogo';
import { PRODUCT_CATEGORIES } from '../data/products';
import { DEPARTMENT_MACHINES } from '../data/machinery';
import { SERVICES_LIST } from '../data/services';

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
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'machinery', label: 'Machinery & QC' },
  { id: 'sectors', label: 'Industries' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenQuote,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="shrink-0 text-left focus:outline-none"
          aria-label="MAT-CUT SOLUTIONS Home"
        >
          <MatcutLogo />
        </button>

        {/* Center: Clean Single-Row Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'text-[#1c4e80] underline decoration-[#f4cb63] decoration-2 underline-offset-8'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Search Trigger + Solid Blue CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-300 bg-[#f4f5f7] px-3.5 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-[#1c4e80] hover:text-[#1c4e80]"
            aria-label="Search tools and machines"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="whitespace-nowrap rounded-full bg-[#1c4e80] px-5 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#153b61] sm:text-sm"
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

      {/* Expandable Clean Search Bar */}
      {searchOpen && (
        <div className="border-t border-gray-200 bg-[#f4f5f7] py-3">
          <div className="container-x">
            <div className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus-within:border-[#1c4e80]">
              <Search className="h-4 w-4 shrink-0 text-gray-400" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PCD, Solid Carbide (Φ0.1–25 mm), HSS, ANCA, Zoller..."
                className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-gray-400 hover:text-gray-700"
                >
                  Clear
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className="mt-2 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-gray-100">
                    {searchResults.map((item, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => {
                            item.action();
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[#f4f5f7]"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 rounded bg-[#eef4fa] px-2 py-0.5 text-[11px] font-bold text-[#1c4e80]">
                            {item.type}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-3 text-sm text-gray-500">
                    No matching products or machines found for "{searchQuery}".
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-md px-3 py-2 text-left text-sm font-semibold ${
                  currentPage === item.id
                    ? 'bg-[#eef4fa] text-[#1c4e80]'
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
