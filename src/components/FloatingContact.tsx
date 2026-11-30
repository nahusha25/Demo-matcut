import React from 'react';
import { MessageSquareQuote } from 'lucide-react';

interface FloatingContactProps {
  onOpenQuote: () => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onOpenQuote }) => {
  return (
    <aside
      aria-label="Quick inquiry"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
      <button
        type="button"
        onClick={onOpenQuote}
        className="group flex items-center gap-2 rounded-full bg-matcut-gold px-4 py-3 text-sm font-bold text-matcut-steel-darker shadow-lg transition-all hover:scale-105 hover:bg-matcut-gold-dark focus:outline-none focus:ring-2 focus:ring-matcut-gold focus:ring-offset-2"
        aria-label="Request a Quote"
      >
        <MessageSquareQuote className="h-5 w-5" />
        <span className="hidden sm:inline">Quick Quote</span>
      </button>
    </aside>
  );
};
