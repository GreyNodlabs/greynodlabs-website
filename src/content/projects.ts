import type { Project } from './types';
import data from './data/projects.json';

/**
 * Projects / case studies. CMS-managed: the records live in `./data/projects.json`
 * (edited and published by the GreyNod Labs CMS through the GitHub API); this module only
 * types them for the rest of the site. Shape: see `Project` in ./types.ts.
 *
 * Source-of-truth rules: URLs and "work performed" are supplied by the owner; no results,
 * testimonials, screenshots or client relationships are claimed unless they are in the data.
 */
export const projects = data as Project[];
