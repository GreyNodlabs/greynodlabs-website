import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { getArticles } from '@/lib/content';
import { PageHero } from '@/components/PageHero';
import { InsightsExplorer } from '@/components/InsightsExplorer';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';

export const metadata: Metadata = buildMetadata({
  title: 'Insights: Cybersecurity and Web Development Articles',
  description: 'Practical articles on web application security, penetration testing, secure development and web development from GreyNod Labs.',
  path: '/insights',
  eyebrow: 'Insights',
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }])} />
      <PageHero
        eyebrow="Insights"
        title="Knowledge for a safer digital world"
        description="Cybersecurity tips, technical write-ups, web development insights and company updates."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Insights' }]}
      />
      <section className="section-light angled">
        <div className="container-x">
          <InsightsExplorer articles={getArticles()} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
