import type { Article } from './types';
import data from './data/articles.json';

/**
 * Insights articles. CMS-managed: the records live in `./data/articles.json` (edited and
 * published by the GreyNod Labs CMS through the GitHub API); this module only types them for
 * the rest of the site. The article thumbnail is `coverImage`. Shape: see `Article` in ./types.ts.
 */
export const articles = data as Article[];
