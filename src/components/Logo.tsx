import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/content/site';

export function Logo({ width = 112, priority = false }: { width?: number; priority?: boolean }) {
  return (
    <Link href="/" aria-label={`${SITE.name} home`} className="inline-block shrink-0">
      <Image
        src={SITE.logo}
        alt={`${SITE.name} logo`}
        width={474}
        height={235}
        priority={priority}
        style={{ width, height: 'auto' }}
      />
    </Link>
  );
}
