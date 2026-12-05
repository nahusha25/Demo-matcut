import React, { useMemo, useState } from 'react';
import { Menu, Search, ShieldCheck, X } from 'lucide-react';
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
  { id: 'home', label: 'Overview' },
  { id: 'products', label: 'Catalogue' },
  { id: 'services', label: 'Reconditioning' },
  { id: 'machinery', label: 'Plant & QC' },
  { id: 'sectors', label: 'Industries' },
  { id: 'about', label: 'Company' },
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
    <header className="sticky top-0 z-50 border-b border-[#153b61] bg-[#1c4e80] text-white shadow-md">
      {/* Single-Row Command Navigation Bar */}
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="shrink-0 text-left focus:outline-none"
            aria-label="MAT-CUT SOLUTIONS Home"
          >
            <MatcutLogo dark />
          </button>
          <span className="hidden items-center gap-1.5 border-l border-white/20 pl-4 text-[11px] font-semibold tracking-wider text-[#f4cb63] uppercase 2xl:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            {COMPANY_INFO.certification}
          </span>
        </div>

        {/* Center Single-Row Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-white/15 text-[#f4cb63]'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Compact Search Trigger + Gold Quote CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            aria-label="Toggle search"
          >
            <Search className="h-3.5 w-3.5 text-[#f4cb63]" />
            <span className="hidden sm:inline">Find Tool / Machine</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="shrink-0 whitespace-nowrap rounded-md bg-[#f4cb63] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1e2126] transition-colors hover:bg-[#e5b53c] sm:text-sm"
          >
            Get Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-white/25 p-2 text-white hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar Drawer */}
      {searchOpen && (
        <div className="border-t border-white/15 bg-[#153b61] py-3">
          <div className="container-x relative">
            <div className="flex items-center gap-2 rounded-md border border-white/20 bg-[#1e2126] px-3.5 py-2">
              <Search className="h-4 w-4 shrink-0 text-[#f4cb63]" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PCD, Solid Carbide (Φ0.1–25 mm), HSS, ANCA MX5, Zoller 450..."
                className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className="mt-2 overflow-hidden rounded-md border border-[#b8bec5] bg-[#eceef1] text-[#1e2126] shadow-xl">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-[#c9ced4]">
                    {searchResults.map((item, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => {
                            item.action();
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[#dfe3e8]"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-bold text-[#1e2126]">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-[#4a4e54]">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 rounded bg-[#1c4e80] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            {item.type}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-3 text-sm text-[#4a4e54]">
                    No tools or machines match "{searchQuery}".
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#153b61] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-md px-3 py-2 text-left text-sm font-semibold ${
                  currentPage === item.id
                    ? 'bg-white/15 text-[#f4cb63]'
                    : 'text-white/85 hover:bg-white/10'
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
