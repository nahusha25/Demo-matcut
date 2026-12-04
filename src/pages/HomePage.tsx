import React from 'react';
import type { PageRoute } from '../components/Header';
import { HeroSection } from '../components/home/HeroSection';
import { CustomerMarquee } from '../components/home/CustomerMarquee';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { PlantBaySwitcher } from '../components/home/PlantBaySwitcher';
import { ServicesOverview } from '../components/home/ServicesOverview';
import { StatsAndSectors } from '../components/home/StatsAndSectors';
import { TestimonialsGrid } from '../components/TestimonialsGrid';

interface HomePageProps {
  onNavigate: (page: PageRoute, categorySlug?: string) => void;
  onOpenQuote: (prefillItem?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <div className="bg-[#dfe3e8]">
      <HeroSection onNavigate={onNavigate} onOpenQuote={onOpenQuote} />
      <CustomerMarquee />
      <ProductShowcase onNavigate={onNavigate} onOpenQuote={onOpenQuote} />
      <PlantBaySwitcher onNavigate={onNavigate} />
      <ServicesOverview onNavigate={onNavigate} onOpenQuote={onOpenQuote} />
      <StatsAndSectors section="stats" onNavigate={onNavigate} />
      <TestimonialsGrid variant="home" />
      <StatsAndSectors
        section="sectors"
        onNavigate={onNavigate}
        onOpenQuote={onOpenQuote}
      />
    </div>
  );
};
