import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MatcutLogo } from './MatcutLogo';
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

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="border-b border-[#d8ccb8] bg-[#faf6ee]">
      <div className="bg-[#6b4423] py-1.5 text-center text-xs text-white">
        {COMPANY_INFO.certification} Certified · {COMPANY_INFO.name} (Est. {COMPANY_INFO.foundedYear})
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="shrink-0 text-left focus:outline-none"
          aria-label="MAT-CUT SOLUTIONS Home"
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
                    ? 'bg-[#6b4423] text-white'
                    : 'text-[#3b3229] hover:bg-[#f4ede0]'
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
            onClick={() => onOpenQuote()}
            className="whitespace-nowrap rounded border border-[#6b4423] bg-white px-4 py-1.5 text-xs font-bold text-[#6b4423] hover:bg-[#6b4423] hover:text-white sm:text-sm"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-[#d8ccb8] p-2 text-[#3b3229] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#d8ccb8] bg-[#f4ede0] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded px-3 py-2 text-left text-sm font-medium ${
                  currentPage === item.id
                    ? 'bg-[#6b4423] text-white'
                    : 'text-[#3b3229] hover:bg-white'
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
