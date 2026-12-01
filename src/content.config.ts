import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Shared schema: everything keeps a `title` (used for <h1>, <title>, sidebar
// links); `date` is only used by `updates`; `external_url` survives from the
// Jekyll sidebar-collection include (links open in a new tab when present).
const docSchema = z.object({
  title: z.string(),
  // Meta description for <meta> and Open Graph tags. When omitted, the page
  // falls back to the first ~160 chars of the body (src/lib/meta.ts).
  description: z.string().max(300).optional(),
  date: z.date().optional(),
  external_url: z.string().url().optional(),
  // Draft entries are still built and served at their real URL (so the link
  // can be shared privately for review), but are hidden from the sidebar,
  // feeds, RSS, and sitemap.
  draft: z.boolean().default(false),
});

// One entry per tracked nuclear project. The file name is the project's URL
// slug (e.g. oklo.md → /oklo/); the markdown body is the project's intro,
// rendered on its landing page. Adding a new project is adding a file here
// plus a src/content/<slug>/ directory with updates/topics/archive.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    // Display name for the landing page cards, sidebar, and <h1>.
    name: z.string(),
    // One-line summary for the landing page cards and <meta> description.
    description: z.string().max(300),
  }),
});

// Per-project section collections. Each entry's id is `<project>/<section>/<slug>`
// (e.g. oklo/updates/2026-05-08-did-anyone-ask), which maps 1:1 onto the URL
// scheme /<project>/<section>/<slug>/. The glob spans all projects so adding
// a project's content directory registers its entries automatically.
const updates = defineCollection({
  loader: glob({ pattern: '**/updates/**/*.md', base: './src/content' }),
  schema: docSchema,
});

const topics = defineCollection({
  loader: glob({ pattern: '**/topics/**/*.md', base: './src/content' }),
  schema: docSchema,
});

const archive = defineCollection({
  loader: glob({ pattern: '**/archive/**/*.md', base: './src/content' }),
  schema: docSchema,
});

export const collections = { projects, updates, topics, archive };
