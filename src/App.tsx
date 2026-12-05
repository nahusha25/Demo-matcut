import { useCallback, useEffect, useState } from 'react';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { FloatingContact } from './components/FloatingContact';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { MachineryPage } from './pages/MachineryPage';
import { SectorsPage } from './pages/SectorsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = [
  'home',
  'products',
  'services',
  'machinery',
  'sectors',
  'about',
  'contact',
];

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'MAT-CUT SOLUTIONS | Precision Cutting Tools, Gauges & Fixtures',
  products: 'Product Catalogue | MAT-CUT SOLUTIONS',
  services: 'Re-Lapping, Re-Tipping & Re-Grinding | MAT-CUT SOLUTIONS',
  machinery: 'Machinery & Quality Lab | MAT-CUT SOLUTIONS',
  sectors: 'Industries Served | MAT-CUT SOLUTIONS',
  about: 'About Company & Customers | MAT-CUT SOLUTIONS',
  contact: 'Contact & Inquiry | MAT-CUT SOLUTIONS',
};

const PAGE_LABELS: Record<PageRoute, string> = {
  home: 'Overview',
  products: 'Catalogue',
  services: 'Reconditioning',
  machinery: 'Plant & QC',
  sectors: 'Industries',
  about: 'Company',
  contact: 'Contact',
};

function parseLocation(): { page: PageRoute; categorySlug: string } {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') {
    return { page: 'home', categorySlug: 'all' };
  }
  const parts = path.slice(1).split('/');
  const first = parts[0] as PageRoute;
  if (VALID_PAGES.includes(first)) {
    if (first === 'products' && parts[1]) {
      return { page: 'products', categorySlug: parts[1] };
    }
    return { page: first, categorySlug: 'all' };
  }
  return { page: 'home', categorySlug: 'all' };
}

function buildPath(page: PageRoute, categorySlug?: string): string {
  if (page === 'home') return '/';
  if (page === 'products' && categorySlug && categorySlug !== 'all') {
    return `/products/${encodeURIComponent(categorySlug)}`;
  }
  return `/${page}`;
}

export function App() {
  const initial = parseLocation();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedCategory, setSelectedCategory] = useState<string>(initial.categorySlug);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<string>('');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocation();
      setCurrentPage(next.page);
      setSelectedCategory(next.categorySlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, categorySlug?: string) => {
    const nextCategory = page === 'products' ? categorySlug || 'all' : 'all';
    const nextPath = buildPath(page, nextCategory);

    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page, categorySlug: nextCategory }, '', nextPath);
    }

    setCurrentPage(page);
    setSelectedCategory(nextCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenQuote = useCallback((prefillItem?: string) => {
    setQuotePrefill(prefillItem || '');
    setQuoteOpen(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#dfe3e8] text-[#1e2126]">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      <main id="main" className="flex-1">
        {currentPage !== 'home' && (
          <div className="border-b border-[#c9ced4] bg-[#eceef1] py-2.5 text-xs">
            <div className="container-x flex items-center gap-2 text-[#4a4e54]">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="font-semibold text-[#1c4e80] hover:underline"
              >
                Overview
              </button>
              <span>/</span>
              <span className="font-bold text-[#1e2126]">
                {PAGE_LABELS[currentPage]}
              </span>
              {currentPage === 'products' && selectedCategory !== 'all' && (
                <>
                  <span>/</span>
                  <span className="uppercase text-[#1c4e80]">
                    {selectedCategory}
                  </span>
                </>
              )}
            </div>
          </div>
        )}
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            key={selectedCategory}
            initialCategorySlug={selectedCategory}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'machinery' && <MachineryPage />}
        {currentPage === 'sectors' && (
          <SectorsPage onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'about' && (
          <AboutPage onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
      <FloatingContact onOpenQuote={() => handleOpenQuote()} />

      <QuoteModal
        isOpen={quoteOpen}
        prefillItem={quotePrefill}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

export default App;
