import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'md' | 'sm';
  arrow?: boolean;
  className?: string;
  external?: boolean;
}

export function ButtonLink({ href, children, variant = 'primary', size = 'md', arrow, className = '', external }: Props) {
  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight size={16} className="arrow" aria-hidden="true" />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
