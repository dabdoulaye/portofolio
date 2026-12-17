import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

/** "fr/mon-projet" -> "mon-projet" */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');
const inLang = (lang: Lang) => (entry: { id: string }) => entry.id.startsWith(`${lang}/`);

export async function getProjects(lang: Lang): Promise<CollectionEntry<'projects'>[]> {
  const all = await getCollection('projects', inLang(lang));
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export async function getExperience(lang: Lang): Promise<CollectionEntry<'experience'>[]> {
  const all = await getCollection('experience', inLang(lang));
  return all.sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
}

export async function getPosts(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
  const all = await getCollection(
    'blog',
    (e) => inLang(lang)(e) && (import.meta.env.DEV || !e.data.draft),
  );
  return all.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}
