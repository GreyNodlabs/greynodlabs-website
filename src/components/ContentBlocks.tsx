import Link from 'next/link';
import { Fragment } from 'react';
import type { ContentBlock } from '@/content/types';

/** Minimal inline markup: [text](url), **bold**, `code`. Internal links use next/link. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith('/') ? (
            <Link key={i} href={href}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        }
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-gn">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case 'h2':
            return (
              <h2 key={i} id={slugify(b.text)}>
                {b.text}
              </h2>
            );
          case 'h3':
            return <h3 key={i}>{b.text}</h3>;
          case 'ul':
          case 'ol': {
            const L = b.type;
            return (
              <L key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </L>
            );
          }
          case 'code':
            return (
              <pre key={i} tabIndex={0}>
                <code>{b.code}</code>
              </pre>
            );
          case 'callout':
            return (
              <aside key={i} className="callout">
                {b.title && <p className="font-bold">{b.title}</p>}
                <p>
                  <Inline text={b.text} />
                </p>
              </aside>
            );
          case 'quote':
            return (
              <blockquote key={i}>
                <p>
                  <Inline text={b.text} />
                </p>
                {b.cite && <footer className="mt-1 text-sm not-italic">{b.cite}</footer>}
              </blockquote>
            );
        }
      })}
    </div>
  );
}
