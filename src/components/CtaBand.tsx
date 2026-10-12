import { SITE } from '@/content/site';

/** Closing band. Shows the contact emails as plain links (no button). */
export function CtaBand({ title = 'Ready to talk about your project?', text = 'Tell us what you need and we will reply with next steps.' }: { title?: string; text?: string }) {
  return (
    <section className="section-dark angled" aria-label="Contact">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="h-section max-w-xl">{title}</h2>
          <p className="lead mt-3 max-w-xl">{text}</p>
        </div>
        <p className="flex flex-col gap-1 text-sm text-muted-light md:items-end">
          <a href={`mailto:${SITE.email}`} className="break-all font-semibold text-white hover:text-violet-pale">{SITE.email}</a>
          <a href={`mailto:${SITE.emailSecondary}`} className="break-all hover:text-white">{SITE.emailSecondary}</a>
        </p>
      </div>
    </section>
  );
}
