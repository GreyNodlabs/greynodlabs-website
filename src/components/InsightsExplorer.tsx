'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Article } from '@/content/types';
import { ArticleCard } from './ArticleCard';
import { CATEGORY_LABELS } from '@/lib/content';

const PAGE = 9;

export function InsightsExplorer({ articles }: { articles: Article[] }) {
  const [filter, setFilter] = useState<'all' | Article['category']>('all');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);

  const categories = useMemo(() => Array.from(new Set(articles.map((a) => a.category))), [articles]);
  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (filter === 'all' || a.category === filter) &&
        (!needle || `${a.title} ${a.summary} ${a.tags.join(' ')}`.toLowerCase().includes(needle)),
    );
  }, [articles, filter, q]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active ? 'border-violet-btn bg-violet-btn text-white' : 'border-line-light bg-white text-text-dark hover:border-violet/50'
    }`;
  const set = (f: typeof filter) => {
    setFilter(f);
    setShown(PAGE);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          <button type="button" className={chip(filter === 'all')} aria-pressed={filter === 'all'} onClick={() => set('all')}>
            All
          </button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(filter === c)} aria-pressed={filter === c} onClick={() => set(c)}>
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search articles</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-dark" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Search articles"
            className="w-full rounded-full border border-line-light bg-white py-2.5 pl-10 pr-4 text-sm text-text-dark placeholder:text-muted-dark focus-visible:outline-2 focus-visible:outline-violet"
          />
        </label>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {matches.length} article{matches.length === 1 ? '' : 's'} found
      </p>

      {matches.length ? (
        <>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.slice(0, shown).map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} showSummary />
              </li>
            ))}
          </ul>
          {shown < matches.length && (
            <div className="mt-10 text-center">
              <button type="button" className="btn btn-outline" onClick={() => setShown((n) => n + PAGE)}>
                Load more articles
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line-light bg-white p-10 text-center">
          <p className="font-bold">No articles match your search.</p>
          <button type="button" className="btn btn-outline btn-sm mt-5" onClick={() => { set('all'); setQ(''); }}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
