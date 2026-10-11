import type { ReactNode } from 'react';
import { PageHero } from './PageHero';
import { CtaBand } from './CtaBand';

/** Date the legal texts were last edited (the real edit date, not a legal-review or effective date). */
export const LEGAL_UPDATED = '11 October 2026';

/**
 * Shared layout for the four legal pages. The review status of these documents is tracked internally in
 * docs/legal-review-checklist.md; the public pages never claim legal review or approval.
 */
export function LegalPage({ eyebrow = 'Legal', title, intro, path, children }: { eyebrow?: string; title: string; intro: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={intro} breadcrumbs={[{ name: 'Home', href: '/' }, { name: title }]} />
      <section className="section-light angled">
        <div className="container-x">
          <article className="legal-doc prose-gn" data-path={path}>
            <p className="legal-meta">Last updated: {LEGAL_UPDATED}</p>
            {children}
          </article>
        </div>
      </section>
      <CtaBand title="Questions about this page?" text="Contact us and we will be happy to help." />
    </>
  );
}
