import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { getProjects } from '@/lib/content';
import { PageHero } from '@/components/PageHero';
import { ProjectsExplorer } from '@/components/ProjectsExplorer';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';

export const metadata: Metadata = buildMetadata({
  title: 'Projects: Websites and Online Stores',
  description: 'A selection of websites and online stores built by GreyNod Labs: e-commerce, custom development, and business and community websites.',
  path: '/projects',
  eyebrow: 'Projects',
});

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])} />
      <PageHero
        eyebrow="Projects"
        title="Real work. Real solutions."
        description="Websites and online stores we have built, with the work performed on each. These are development projects, not security assessments."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Projects' }]}
      />
      <section className="section-light angled">
        <div className="container-x">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>
      <CtaBand title="Have a project in mind?" />
    </>
  );
}
