import { SITE } from '@/config/site';
import type { Lang } from '@/i18n/ui';

/** JSON-LD : aide les moteurs et les agents IA à comprendre qui est derrière le site. */
export function personSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.name,
    jobTitle: SITE.jobTitle[lang],
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    sameAs: Object.values(SITE.socials),
    knowsLanguage: ['fr', 'en'],
    knowsAbout: ['Software architecture', 'TypeScript', 'React', 'Java', 'Healthcare interoperability'],
  };
}

export function websiteSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: lang,
    author: { '@id': `${SITE.url}/#person` },
  };
}

export function profilePageSchema(lang: Lang, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: lang,
    mainEntity: { '@id': `${SITE.url}/#person` },
  };
}

export function serviceSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${SITE.name} — ${SITE.jobTitle[lang]}`,
    url: SITE.url,
    founder: { '@id': `${SITE.url}/#person` },
    areaServed: ['FR', 'EU'],
    availableLanguage: ['French', 'English'],
  };
}

export function articleSchema(opts: {
  lang: Lang;
  url: string;
  title: string;
  description: string;
  published: Date;
  updated?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    inLanguage: opts.lang,
    datePublished: opts.published.toISOString(),
    dateModified: (opts.updated ?? opts.published).toISOString(),
    author: { '@id': `${SITE.url}/#person` },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
