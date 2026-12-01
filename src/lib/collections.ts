// URL scheme helpers for the project-oriented layout.
//
// Section collection entries (updates, topics, archive) have ids of the form
// `<project>/<section>/<slug>` (e.g. oklo/updates/2026-05-08-did-anyone-ask),
// which map 1:1 onto URLs `/<project>/<section>/<slug>/`.
import type { CollectionEntry } from 'astro:content';

export type Section = 'updates' | 'topics' | 'archive';

// Any of the section collections — they share the docSchema, so id is all
// the helpers need.
export type SectionEntry = CollectionEntry<'updates'>;

export interface ResolvedEntryId {
  project: string;
  section: Section;
  slug: string;
}

export function resolveEntryId(id: string): ResolvedEntryId {
  const [project, section, ...rest] = id.split('/');
  return { project, section: section as Section, slug: rest.join('/') };
}

/** Absolute URL (with trailing slash) for a section collection entry. */
export function entryUrl(entry: SectionEntry): string {
  const { project, section, slug } = resolveEntryId(entry.id);
  return `/${project}/${section}/${slug}/`;
}

/** Section entries belonging to one project (by id prefix). */
export function entriesForProject(
  entries: readonly SectionEntry[],
  project: string,
): SectionEntry[] {
  return entries.filter((e) => e.id.startsWith(`${project}/`));
}
