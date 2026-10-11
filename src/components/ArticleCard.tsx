import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Article } from '@/content/types';
import { CATEGORY_LABELS } from '@/lib/content';
import { formatDate } from '@/lib/format';

export function ArticleCard({ article, showSummary = false }: { article: Article; showSummary?: boolean }) {
  return (
    <Link href={`/insights/${article.slug}`} className="card-light group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/8.5] overflow-hidden bg-ink">
        <Image
          src={article.coverImage.src}
          alt={article.coverImage.alt}
          width={article.coverImage.width}
          height={article.coverImage.height}
          sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 90vw"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.05rem] font-bold leading-snug tracking-tight">{article.title}</h3>
        {showSummary && <p className="mt-2 text-sm leading-relaxed text-muted-dark">{article.summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="rounded-full bg-violet/15 px-2.5 py-1 text-[0.7rem] font-semibold text-violet-deep">
              {CATEGORY_LABELS[article.category]}
            </span>
            <time dateTime={article.publishedAt} className="text-xs text-muted-dark">
              {formatDate(article.publishedAt)}
            </time>
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet/15 text-violet-deep transition group-hover:bg-violet-deep group-hover:text-white">
            <ArrowRight size={16} aria-hidden="true" />
            <span className="sr-only">Read article</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
