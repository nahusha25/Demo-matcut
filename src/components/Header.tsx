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
    <header className="border-b border-[#b8bec5] bg-[#eceef1]">
      <div className="bg-[#1c4e80] py-1.5 text-center text-xs text-white">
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
                    ? 'bg-[#1c4e80] text-white'
                    : 'text-[#2a2d32] hover:bg-[#dfe3e8]'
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
            className="whitespace-nowrap rounded border border-[#1c4e80] bg-white px-4 py-1.5 text-xs font-bold text-[#1c4e80] hover:bg-[#1c4e80] hover:text-white sm:text-sm"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-[#b8bec5] p-2 text-[#2a2d32] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#b8bec5] bg-[#dfe3e8] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded px-3 py-2 text-left text-sm font-medium ${
                  currentPage === item.id
                    ? 'bg-[#1c4e80] text-white'
                    : 'text-[#2a2d32] hover:bg-white'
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
