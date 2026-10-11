import { ButtonLink } from './ButtonLink';

export function CtaBand({ title = 'Ready to talk about your project?', text = 'Tell us what you need and we will reply with next steps.', href = '/contact', label = 'Request a Consultation' }: { title?: string; text?: string; href?: string; label?: string }) {
  return (
    <section className="section-dark angled" aria-label="Contact call to action">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="h-section max-w-xl">{title}</h2>
          <p className="lead mt-3 max-w-xl">{text}</p>
        </div>
        <ButtonLink href={href} arrow>{label}</ButtonLink>
      </div>
    </section>
  );
}
