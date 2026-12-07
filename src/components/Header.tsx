import React, { useMemo, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { MatcutLogo } from './MatcutLogo';
import { COMPANY_INFO } from '../data/company';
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
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'machinery', label: 'Machinery' },
  { id: 'sectors', label: 'Sectors' },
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
    <header className="sticky top-0 z-50 border-b border-[#d6cfc2] bg-[#faf8f2]">
      <div className="bg-[#1d3557] py-1.5 text-center text-xs text-white">
        {COMPANY_INFO.certification} Certified · {COMPANY_INFO.name} (Est. {COMPANY_INFO.foundedYear})
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="shrink-0 text-left focus:outline-none"
          aria-label="MATCUT SOLUTIONS Home"
        >
          <MatcutLogo />
        </button>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium ${
                  active
                    ? 'bg-[#1d3557] text-white'
                    : 'text-[#2d3748] hover:bg-[#f5f1e8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={`inline-flex items-center justify-center rounded border p-2 transition-colors ${
              searchOpen
                ? 'border-[#1d3557] bg-[#1d3557] text-white'
                : 'border-[#d6cfc2] bg-white text-[#1d3557] hover:border-[#1d3557]'
            }`}
            aria-label="Search tools and machines"
            title="Search tools & machines"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="whitespace-nowrap rounded border border-[#1d3557] bg-white px-4 py-1.5 text-xs font-bold text-[#1d3557] hover:bg-[#1d3557] hover:text-white sm:text-sm"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-[#d6cfc2] p-2 text-[#2d3748] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#d6cfc2] bg-[#f5f1e8] py-3">
          <div className="container-x">
            <div className="flex items-center gap-2 rounded border border-[#d6cfc2] bg-white px-3.5 py-2 focus-within:border-[#1d3557]">
              <Search className="h-4 w-4 shrink-0 text-[#4a5568]" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PCD, Solid Carbide (Φ0.1–25 mm), HSS, ANCA, Zoller..."
                className="w-full bg-transparent text-sm text-[#1f2933] placeholder:text-[#64748b] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#64748b] hover:text-[#1f2933]"
                >
                  Clear
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className="mt-2 overflow-hidden rounded border border-[#d6cfc2] bg-white shadow-md">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-[#e2ddd2]">
                    {searchResults.map((item, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => {
                            item.action();
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[#faf8f2]"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-sm font-semibold text-[#1f2933]">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-[#64748b]">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 rounded bg-[#f5f1e8] px-2 py-0.5 text-[11px] font-bold text-[#1d3557]">
                            {item.type}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-3 text-sm text-[#64748b]">
                    No tools or machines match "{searchQuery}".
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-[#d6cfc2] bg-[#f5f1e8] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded px-3 py-2 text-left text-sm font-medium ${
                  currentPage === item.id
                    ? 'bg-[#1d3557] text-white'
                    : 'text-[#2d3748] hover:bg-white'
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
