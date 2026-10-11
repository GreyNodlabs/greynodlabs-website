import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ButtonLink';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="section-dark angled-first grid min-h-[80vh] place-items-center px-5 pt-32 pb-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5rem)]">Page not found</h1>
        <p className="lead mx-auto mt-5 max-w-md">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
