'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Project } from '@/content/types';
import { ProjectCard } from './ProjectCard';
import { CATEGORY_LABELS } from '@/lib/content';

type Filter = 'all' | Project['category'];

/** All projects are rendered server-side in the initial HTML; filtering only toggles visibility client-side. */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');

  const categories = useMemo(() => Array.from(new Set(projects.map((p) => p.category))), [projects]);
  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === 'all' || p.category === filter) &&
        (!needle || `${p.title} ${p.summary} ${p.tags.join(' ')}`.toLowerCase().includes(needle)),
    );
  }, [projects, filter, q]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active ? 'border-violet-btn bg-violet-btn text-white' : 'border-line-light bg-white text-text-dark hover:border-violet/50'
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          <button type="button" className={chip(filter === 'all')} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All
          </button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(filter === c)} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search projects</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-dark" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects"
            className="w-full rounded-full border border-line-light bg-white py-2.5 pl-10 pr-4 text-sm text-text-dark placeholder:text-muted-dark focus-visible:outline-2 focus-visible:outline-violet"
          />
        </label>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visible.length} project{visible.length === 1 ? '' : 's'} shown
      </p>

      {visible.length ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line-light bg-white p-10 text-center">
          <p className="font-bold">No projects match your search.</p>
          <p className="mt-1 text-sm text-muted-dark">Try a different category or clear the search box.</p>
          <button type="button" className="btn btn-outline btn-sm mt-5" onClick={() => { setFilter('all'); setQ(''); }}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
