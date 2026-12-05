/**
 * Configure your form delivery endpoint before production launch.
 * Examples:
 * - Formspree:  'https://formspree.io/f/YOUR_FORM_ID'
 * - Web3Forms:  'https://api.web3forms.com/submit'
 * - Custom API: 'https://api.matcutsolutions.com/inquiries'
 */
export const FORM_ENDPOINT = '';

export interface InquiryPayload {
  source: 'quote-modal' | 'contact-page';
  name: string;
  company: string;
  contact: string;
  category: string;
  message: string;
  honeypot?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_PHONE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;

export function validateInquiry(
  payload: InquiryPayload,
  requireMessage = false
): string | null {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return 'Unable to process request.';
  }

  const name = payload.name.trim();
  if (name.length < 2 || name.length > 100) {
    return 'Please enter your full name (2–100 characters).';
  }

  const company = payload.company.trim();
  if (company.length < 2 || company.length > 120) {
    return 'Please enter your company or plant name (2–120 characters).';
  }

  const contact = payload.contact.trim();
  const normalizedPhone = contact.replace(/[\s\-()]/g, '');
  if (!EMAIL_RE.test(contact) && !INDIAN_PHONE_RE.test(normalizedPhone)) {
    return 'Enter a valid email address or 10-digit Indian mobile number.';
  }

  const message = payload.message.trim();
  if (requireMessage && message.length < 5) {
    return 'Please describe your tooling or service requirements (at least 5 characters).';
  }
  if (message.length > 1500) {
    return 'Notes/requirements must be 1,500 characters or fewer.';
  }

  return null;
}

export async function submitInquiry(payload: InquiryPayload): Promise<void> {
  if (!FORM_ENDPOINT) {
    // Fallback when client has not yet configured FORM_ENDPOINT (Formspree / Web3Forms / API URL)
    console.info(
      '[MAT-CUT Form] FORM_ENDPOINT is not configured in src/lib/formConfig.ts. Payload captured locally:',
      payload
    );
    await new Promise((resolve) => setTimeout(resolve, 450));
    return;
  }

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      source: payload.source,
      name: payload.name.trim(),
      company: payload.company.trim(),
      contact: payload.contact.trim(),
      category: payload.category,
      message: payload.message.trim(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
}
