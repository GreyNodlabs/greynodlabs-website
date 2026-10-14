'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE } from '@/content/site';
import type { EnquiryGroup } from '@/lib/content';
import { EMAIL_RE, buildWhatsAppUrl } from '@/lib/whatsapp';
declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      eventParams?: Record<string, string>
    ) => void;
  }
}
type Errors = Partial<Record<'name' | 'email' | 'service' | 'message', string>>;

interface Props {
  /** Dropdown options, grouped (built from the service list in src/lib/content.ts). */
  groups: EnquiryGroup[];
  /** compact = homepage panel (visually-hidden labels); full = /contact page (visible labels). */
  variant?: 'compact' | 'full';
  /** Option value (service slug or "other") to preselect. */
  defaultService?: string;
}

/**
 * WhatsApp enquiry form. Nothing is sent to a server, logged or stored: on submit the browser opens
 * WhatsApp with a pre-filled message, and the visitor still has to press Send in WhatsApp.
 */
export function ContactForm({ groups, variant = 'compact', defaultService = '' }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState<string | null>(null); // wa.me URL after the attempt
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const full = variant === 'full';

  const labelCls = full ? 'mb-1.5 block text-sm font-semibold text-white' : 'sr-only';
  const id = (n: string) => `${uid}-${n}`;
  const err = (n: keyof Errors) =>
    errors[n] ? (
      <p id={id(`${n}-err`)} className="mt-1.5 text-sm text-[#ff9aa8]">
        {errors[n]}
      </p>
    ) : null;
  const aria = (n: keyof Errors) => ({
    'aria-invalid': errors[n] ? (true as const) : undefined,
    'aria-describedby': errors[n] ? id(`${n}-err`) : undefined,
  });

  const labelFor = (value: string) =>
    groups.flatMap((g) => g.options).find((o) => o.value === value)?.label ?? value;

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (busy) return; // prevent duplicate submissions
    const form = ev.currentTarget;
    const d = new FormData(form);
    const name = String(d.get('name') ?? '').trim();
    const email = String(d.get('email') ?? '').trim();
    const service = String(d.get('service') ?? '');
    const message = String(d.get('message') ?? '').trim();

    const e: Errors = {};
    if (name.length < 2) e.name = 'Please enter your name.';
    if (!email) e.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(email)) e.email = 'Please enter a valid email address.';
    if (!service) e.service = 'Please select a service.';
    if (message.length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
    setErrors(e);
    setOpened(null);
    const first = Object.keys(e)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    
const url = buildWhatsAppUrl({ name, email, service: labelFor(service), message });
setBusy(true);
timer.current = setTimeout(() => setBusy(false), 3000);

// Track the enquiry button click without sending form contents to GA4.
window.gtag?.('event', 'whatsapp_click', {
  event_category: 'contact',
  event_label: 'contact_form',
});

window.open(url, '_blank', 'noopener,noreferrer');
setOpened(url);

  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className={labelCls}>Your name</label>
          <input id={id('name')} name="name" autoComplete="name" required placeholder="Your Name" className="field" {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor={id('email')} className={labelCls}>Email address</label>
          <input id={id('email')} name="email" type="email" autoComplete="email" required placeholder="Email Address" className="field" {...aria('email')} />
          {err('email')}
        </div>
      </div>

      <div>
        <label htmlFor={id('service')} className={labelCls}>Service</label>
        <select id={id('service')} name="service" required defaultValue={defaultService} className="field" {...aria('service')}>
          <option value="" disabled>Select a Service</option>
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {err('service')}
      </div>

      <div>
        <label htmlFor={id('message')} className={labelCls}>Message</label>
        <textarea id={id('message')} name="message" rows={full ? 6 : 4} required placeholder="Tell us about your project..." className="field resize-y" {...aria('message')} />
        {err('message')}
      </div>

      <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-70">
        <MessageCircle size={16} aria-hidden="true" /> Continue on WhatsApp <ArrowRight size={16} className="arrow" aria-hidden="true" />
      </button>

      <div role="status" aria-live="polite">
        {opened && (
          <p className="rounded-xl border border-violet/40 bg-violet/10 p-4 text-sm leading-relaxed">
            WhatsApp should now be open with your message ready. It has <strong>not been sent</strong> until you press
            Send in WhatsApp. If nothing opened,{' '}
            <a className="font-semibold underline" href={opened} target="_blank" rel="noopener noreferrer">try again</a>{' '}
            or message us directly on <a className="font-semibold underline" href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' '}
            at {SITE.phoneDisplay}, or email{' '}
            <a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        )}
      </div>

      {full && (
        <p className="text-xs leading-relaxed text-muted-light">
          This form prepares a WhatsApp message for you to send. We do not store what you type here. See our{' '}
          <a href="/privacy" className="underline">Privacy Policy</a>. Please do not include passwords or sensitive data.
        </p>
      )}
    </form>
  );
}
