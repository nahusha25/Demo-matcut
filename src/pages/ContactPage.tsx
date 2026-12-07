import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCT_CATEGORIES } from '../data/products';
import { submitInquiry, validateInquiry } from '../lib/formConfig';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [interest, setInterest] = useState('PCD Tools');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const mountedAtRef = useRef<number>(Date.now());

  const hasDirectContact = Boolean(
    COMPANY_INFO.phone || COMPANY_INFO.email || COMPANY_INFO.address
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const payload = {
      source: 'contact-page' as const,
      name,
      company,
      contact,
      category: interest,
      message,
      honeypot,
      formOpenedAt: mountedAtRef.current,
    };

    const validationError = validateInquiry(payload, true);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitInquiry(payload);
      setSent(true);
    } catch {
      setErrorMsg(
        'Could not send your inquiry right now. Please try again in a moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1d3557]">
            Get in Touch
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#1f2933] sm:text-4xl">
            Contact {COMPANY_INFO.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4a5568] sm:text-base">
            Send us your tooling requirements, re-tipping / re-grinding inquiries, or custom gauge and fixture specifications.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#d6cfc2] bg-[#faf8f2] p-6">
              <h2 className="text-lg font-bold text-[#1f2933]">
                Engineering Desk
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                {COMPANY_INFO.certification} Certified Manufacturing · 28,500 sq.ft RCC Facility
              </p>

              <div className="mt-6 space-y-4 text-sm text-[#2d3748]">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                  <div>
                    <p className="font-semibold text-[#1f2933]">Business Hours</p>
                    <p className="text-xs text-[#64748b]">
                      {COMPANY_INFO.businessHours}
                    </p>
                  </div>
                </div>

                {COMPANY_INFO.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                    <div>
                      <p className="font-semibold text-[#1f2933]">Phone</p>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-xs text-[#1d3557] hover:underline"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                )}

                {COMPANY_INFO.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                    <div>
                      <p className="font-semibold text-[#1f2933]">Email</p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-xs text-[#1d3557] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                )}

                {COMPANY_INFO.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                    <div>
                      <p className="font-semibold text-[#1f2933]">Plant Address</p>
                      <p className="text-xs text-[#64748b]">{COMPANY_INFO.address}</p>
                    </div>
                  </div>
                )}

                {!hasDirectContact && (
                  <div className="flex items-start gap-3 border-t border-[#e2ddd2] pt-4">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1d3557]" />
                    <p className="text-xs text-[#4a5568]">
                      Use the inquiry form to reach our application engineering team for tooling quotes, custom gauges, or reconditioning schedules.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#d6cfc2] bg-[#faf8f2] p-6 sm:p-8 lg:col-span-7">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
                <h2 className="text-xl font-bold text-[#1f2933]">
                  Inquiry Submitted
                </h2>
                <p className="mt-2 text-sm text-[#4a5568]">
                  Thank you{name ? `, ${name}` : ''}. Your inquiry regarding{' '}
                  <span className="font-semibold text-[#1f2933]">{interest}</span>{' '}
                  has been recorded.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setCompany('');
                    setContact('');
                    setMessage('');
                    setErrorMsg(null);
                  }}
                  className="mt-6 rounded-lg bg-[#1d3557] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#142640]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h2 className="text-lg font-bold text-[#1f2933]">
                  Send a Tooling or Service Inquiry
                </h2>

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
                    <label className="mb-1 block text-xs font-semibold text-[#1f2933]">
                      Full Name *
                    </label>
                    <input
                      required
                      maxLength={100}
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-2.5 text-sm focus:border-[#1d3557] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#1f2933]">
                      Company / Plant Name *
                    </label>
                    <input
                      required
                      maxLength={120}
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company or plant name"
                      className="w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-2.5 text-sm focus:border-[#1d3557] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#1f2933]">
                      Email or 10-Digit Mobile *
                    </label>
                    <input
                      required
                      maxLength={120}
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@company.com or 98XXXXXXXX"
                      className="w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-2.5 text-sm focus:border-[#1d3557] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#1f2933]">
                      Category / Service
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-2.5 text-sm focus:border-[#1d3557] focus:outline-none"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="Re-Lapping / Re-Tipping / Re-Grinding">
                        Services: Re-Lapping / Re-Tipping / Re-Grinding
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1f2933]">
                    Requirements / Drawing Notes *
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe tool type, diameter range, material, or quantity..."
                    className="w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-2.5 text-sm focus:border-[#1d3557] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1d3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142640] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {isSubmitting ? 'Sending...' : 'Send Inquiry to Engineering'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
