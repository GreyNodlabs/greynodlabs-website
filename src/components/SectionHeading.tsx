import type { ReactNode } from 'react';

interface Props {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, as: H = 'h2', className = '' }: Props) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <H className="h-section mt-3">{title}</H>
      {description && <p className="lead mt-4 max-w-2xl">{description}</p>}
    </div>
  );
}
