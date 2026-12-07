import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { submitInquiry, validateInquiry } from '../lib/formConfig';

interface QuoteModalProps {
  isOpen: boolean;
  prefillItem?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  prefillItem = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [category, setCategory] = useState(prefillItem || 'PCD Tools');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const firstInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const openedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (prefillItem) {
      setCategory(prefillItem);
    }
    setSubmitted(false);
    setErrorMsg(null);
    if (isOpen) {
      openedAtRef.current = Date.now();
    }
  }, [prefillItem, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const payload = {
      source: 'quote-modal' as const,
      name,
      company,
      contact: emailOrPhone,
      category,
      message: notes,
      honeypot,
      formOpenedAt: openedAtRef.current,
    };

    const validationError = validateInquiry(payload, false);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitInquiry(payload);
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Could not send your quote request right now. Please try again in a moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#d8ccb8] bg-[#faf6ee] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#d8ccb8] bg-[#6b4423] px-6 py-4 text-white">
          <div>
            <h2 id="quote-modal-title" className="text-lg font-bold">
              Request a Technical Quote
            </h2>
            <p className="text-xs text-amber-100">
              MATCUT SOLUTIONS · ISO 9001:2015 Certified Engineering
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-amber-100 hover:bg-white/10 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
            <h3 className="text-lg font-bold text-[#2b241d]">
              Quote Request Received
            </h3>
            <p className="mt-2 text-sm text-[#574b3e]">
              Thank you{name ? `, ${name}` : ''}. Your request for{' '}
              <span className="font-semibold text-[#2b241d]">{category}</span> has
              been logged for our application engineering team.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-[#6b4423] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#523319]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#2b241d]">
                  Your Name *
                </label>
                <input
                  ref={firstInputRef}
                  required
                  maxLength={100}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-[#d8ccb8] bg-white px-3 py-2 text-sm focus:border-[#6b4423] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#2b241d]">
                  Company Name *
                </label>
                <input
                  required
                  maxLength={120}
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or plant name"
                  className="w-full rounded-lg border border-[#d8ccb8] bg-white px-3 py-2 text-sm focus:border-[#6b4423] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2b241d]">
                Work Email or 10-Digit Mobile *
              </label>
              <input
                required
                maxLength={120}
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="name@company.com or 98XXXXXXXX"
                className="w-full rounded-lg border border-[#d8ccb8] bg-white px-3 py-2 text-sm focus:border-[#6b4423] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2b241d]">
                Product / Service Interest
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#d8ccb8] bg-white px-3 py-2 text-sm focus:border-[#6b4423] focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
                <option value="Re-Lapping Service">Service: Re-Lapping</option>
                <option value="Re-Tipping Service">Service: Re-Tipping</option>
                <option value="Re-Grinding Service">Service: Re-Grinding</option>
                {prefillItem &&
                  !PRODUCT_CATEGORIES.some((c) => c.name === prefillItem) && (
                    <option value={prefillItem}>{prefillItem}</option>
                  )}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#2b241d]">
                Specifications / Diameter / Drawing Notes
              </label>
              <textarea
                rows={3}
                maxLength={1500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share diameter range, material, tolerance, or reconditioning quantity..."
                className="w-full rounded-lg border border-[#d8ccb8] bg-white px-3 py-2 text-sm focus:border-[#6b4423] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="rounded-lg border border-[#d8ccb8] bg-white px-4 py-2 text-sm font-medium text-[#2b241d] hover:bg-[#f4ede0] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#6b4423] px-5 py-2 text-sm font-semibold text-white hover:bg-[#523319] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {isSubmitting ? 'Sending...' : 'Send Tooling Quote Request'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
