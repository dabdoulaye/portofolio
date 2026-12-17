import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/');
  return isLang(segment) ? segment : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export const otherLang = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');

/** Préfixe une route avec la langue (la langue par défaut n'a pas de préfixe). */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** Routes localisées : un seul endroit pour les slugs de section. */
export const routes = {
  home: (lang: Lang) => localePath(lang, '/'),
  project: (lang: Lang, slug: string) =>
    localePath(lang, lang === 'fr' ? `/projets/${slug}/` : `/projects/${slug}/`),
  blog: (lang: Lang) => localePath(lang, '/blog/'),
  post: (lang: Lang, slug: string) => localePath(lang, `/blog/${slug}/`),
  section: (lang: Lang, id: string) => `${localePath(lang, '/')}#${id}`,
};

export const localeTag: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US' };

export function formatMonth(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(localeTag[lang], { month: 'short', year: 'numeric' }).format(date);
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(localeTag[lang], { dateStyle: 'long' }).format(date);
}
