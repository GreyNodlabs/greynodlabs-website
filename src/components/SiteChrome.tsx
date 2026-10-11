'use client';

import { usePathname } from 'next/navigation';
import { Header } from './Header';

/** Wraps the page with the site header and footer, except on the standalone /connect business-card page. */
export function SiteChrome({ footer, children }: { footer: React.ReactNode; children: React.ReactNode }) {
  const bare = usePathname() === '/connect';
  return (
    <>
      {!bare && <Header />}
      <main id="main">{children}</main>
      {!bare && footer}
    </>
  );
}
