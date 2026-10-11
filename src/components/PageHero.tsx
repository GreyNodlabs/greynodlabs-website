import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';

interface Props {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: { name: string; href?: string }[];
  children?: ReactNode;
}

/** Dark intro band used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children }: Props) {
  return (
    <section className="section-dark angled-first relative overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-[calc(var(--cut)+4rem)]">
      <div className="stars pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative">
        {breadcrumbs && (
          <div className="mb-8">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.25rem,5.5vw,4.25rem)] text-balance">{title}</h1>
        {description && <p className="lead mt-6 max-w-2xl">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
