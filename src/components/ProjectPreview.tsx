'use client';

import { useState } from 'react';
import { ExternalLink, MonitorPlay } from 'lucide-react';

/**
 * Optional interactive preview of a project's live website.
 * - Nothing is loaded until the visitor asks for it (no third-party requests on page load).
 * - The iframe is sandboxed (scripts + same-origin of the *framed* site only; no top navigation,
 *   no popups, no forms, no access to this site) and sends no referrer.
 * - Many sites forbid embedding (X-Frame-Options / CSP frame-ancestors). That cannot be detected
 *   from here, so the open-website link stays visible and the hint explains a blank frame.
 */
export function ProjectPreview({ url, title }: { url: string; title: string }) {
  const [on, setOn] = useState(false);
  const host = new URL(url).hostname.replace(/^www\./, '');
  return (
    <section aria-labelledby="live-preview" className="mt-12">
      <h2 id="live-preview" className="text-xl font-bold tracking-tight">Live website</h2>
      <p className="mt-2 text-sm text-muted-dark">
        {host} — open the site directly, or load an interactive preview here.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          Open {host} <ExternalLink size={15} aria-hidden="true" />
        </a>
        {!on && (
          <button type="button" onClick={() => setOn(true)} className="btn btn-ghost btn-sm" aria-controls="preview-frame">
            <MonitorPlay size={15} aria-hidden="true" /> Load interactive preview
          </button>
        )}
      </div>
      {on && (
        <div id="preview-frame" className="mt-5 overflow-hidden rounded-2xl border border-line-light bg-white shadow-lg">
          <div className="flex items-center gap-2 border-b border-line-light bg-ink px-4 py-2 text-xs text-muted-light">
            <span className="truncate">{host}</span>
          </div>
          <iframe
            src={url}
            title={`Interactive preview of ${title}`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            className="block h-[28rem] w-full bg-white sm:h-[34rem]"
          />
        </div>
      )}
      {on && (
        <p className="mt-3 text-xs text-muted-dark">
          This is the live website, not a screenshot. If the frame stays blank, the site does not allow embedding — use the open link above.
        </p>
      )}
    </section>
  );
}
