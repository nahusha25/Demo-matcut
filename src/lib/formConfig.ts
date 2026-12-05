/**
 * Configure your HTTPS form delivery endpoint before production launch.
 * Examples:
 * - Formspree:  'https://formspree.io/f/YOUR_FORM_ID'
 * - Web3Forms:  'https://api.web3forms.com/submit'
 * - Custom API: 'https://api.matcutsolutions.com/inquiries'
 */
export const FORM_ENDPOINT: string = '';

export interface InquiryPayload {
  source: 'quote-modal' | 'contact-page';
  name: string;
  company: string;
  contact: string;
  category: string;
  message: string;
  honeypot?: string;
  formOpenedAt?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_PHONE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const COOLDOWN_MS = 15_000;
const MIN_FILL_MS = 1_500;
const LAST_SUBMIT_KEY = 'matcut_last_inquiry_ts';

export function sanitizeInput(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

export function validateInquiry(
  payload: InquiryPayload,
  requireMessage = false
): string | null {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return 'Unable to process request.';
  }

  if (payload.formOpenedAt && Date.now() - payload.formOpenedAt < MIN_FILL_MS) {
    return 'Please take a moment to review your details before sending.';
  }

  try {
    const last = Number(window.sessionStorage.getItem(LAST_SUBMIT_KEY) || '0');
    if (last && Date.now() - last < COOLDOWN_MS) {
      return 'Please wait a few seconds before sending another inquiry.';
    }
  } catch {
    // Ignore sessionStorage restrictions
  }

  const name = sanitizeInput(payload.name);
  if (name.length < 2 || name.length > 100) {
    return 'Please enter your full name (2–100 characters).';
  }

  const company = sanitizeInput(payload.company);
  if (company.length < 2 || company.length > 120) {
    return 'Please enter your company or plant name (2–120 characters).';
  }

  const contact = sanitizeInput(payload.contact);
  const normalizedPhone = contact.replace(/[\s\-()]/g, '');
  if (!EMAIL_RE.test(contact) && !INDIAN_PHONE_RE.test(normalizedPhone)) {
    return 'Enter a valid email address or 10-digit Indian mobile number.';
  }

  const message = sanitizeInput(payload.message);
  if (requireMessage && message.length < 5) {
    return 'Please describe your tooling or service requirements (at least 5 characters).';
  }
  if (message.length > 1500) {
    return 'Notes/requirements must be 1,500 characters or fewer.';
  }

  return null;
}

export async function submitInquiry(payload: InquiryPayload): Promise<void> {
  const cleanBody = {
    source: payload.source,
    name: sanitizeInput(payload.name),
    company: sanitizeInput(payload.company),
    contact: sanitizeInput(payload.contact),
    category: sanitizeInput(payload.category),
    message: sanitizeInput(payload.message),
  };

  if (!FORM_ENDPOINT) {
    // Local fallback when FORM_ENDPOINT is not yet configured; never log PII to console
    await new Promise((resolve) => setTimeout(resolve, 450));
    try {
      window.sessionStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
    } catch {
      // Ignore sessionStorage restrictions
    }
    return;
  }

  if (!FORM_ENDPOINT.startsWith('https://')) {
    throw new Error('Insecure form endpoint configuration.');
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanBody),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    try {
      window.sessionStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
    } catch {
      // Ignore sessionStorage restrictions
    }
  } finally {
    window.clearTimeout(timeout);
  }
}
