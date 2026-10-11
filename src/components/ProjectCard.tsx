import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/content/types';
import { ENGAGEMENT_LABELS } from '@/lib/content';

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const label = ENGAGEMENT_LABELS[project.engagement];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-ink text-white shadow-[0_18px_40px_-18px_rgba(12,13,20,.6)] transition duration-300 hover:-translate-y-1 hover:border-violet/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw"
          priority={priority}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-ink/70 text-white backdrop-blur transition group-hover:bg-violet-btn">
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.05rem] font-bold leading-snug">{project.title}</h3>
        {label && <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-violet-soft">{label}</p>}
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[0.7rem] text-violet-pale">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
