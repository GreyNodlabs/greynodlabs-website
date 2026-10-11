import { SITE } from '@/content/site';

export interface Enquiry {
  name: string;
  email: string;
  service: string;
  message: string;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Keeps the pre-filled link comfortably under typical URL limits. */
export const MAX_MESSAGE_CHARS = 1500;

/** Removes control characters (keeping newlines), normalises line endings and trims. */
export const clean = (v: string, max = 500): string =>
  v
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);

export function buildWhatsAppMessage(e: Enquiry): string {
  return [
    'Hello GreyNod Labs,',
    '',
    "I'd like to make an enquiry.",
    '',
    `Name: ${clean(e.name, 100).replace(/\n/g, ' ')}`,
    `Email: ${clean(e.email, 200).replace(/\n/g, ' ')}`,
    `Service: ${clean(e.service, 120).replace(/\n/g, ' ')}`,
    '',
    'Project details:',
    clean(e.message, MAX_MESSAGE_CHARS),
    '',
    'Please contact me regarding this enquiry.',
    '',
    'Thank you.',
  ].join('\n');
}

export const buildWhatsAppUrl = (e: Enquiry): string =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage(e))}`;
