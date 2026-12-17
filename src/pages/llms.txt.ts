import type { APIRoute } from 'astro';
import { SITE } from '@/config/site';
import { skillGroups } from '@/data/skills';
import { routes } from '@/i18n/utils';
import { getExperience, getPosts, getProjects, slugOf } from '@/lib/content';

/**
 * llms.txt (https://llmstxt.org) : résumé Markdown du site pour les agents IA.
 * Généré au build à partir des mêmes contenus que les pages : jamais désynchronisé.
 */
export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const [projects, jobs, posts] = await Promise.all([getProjects('en'), getExperience('en'), getPosts('en')]);

  const body = `# ${SITE.name}

> ${SITE.jobTitle.en}. Freelance senior software engineer based in France, working remotely in French and English. Designs and ships robust web platforms, from architecture to production.

- Contact: ${SITE.email}
- Availability: ${SITE.available ? 'available for new freelance projects' : 'currently on assignment'}
- Resume (PDF): ${abs(SITE.cv.en)} (French: ${abs(SITE.cv.fr)})
- French version of the site: ${abs(routes.home('fr'))}

## Projects

${projects.map((p) => `- [${p.data.title}](${abs(routes.project('en', slugOf(p.id)))}): ${p.data.summary} Stack: ${p.data.stack.join(', ')}.`).join('\n')}

## Experience

${jobs.map((j) => `- ${j.data.role} at ${j.data.company} (${j.data.start.getFullYear()}–${j.data.end ? j.data.end.getFullYear() : 'present'}): ${j.data.summary}`).join('\n')}

## Skills

${skillGroups.map((g) => `- ${g.title.en}: ${g.skills.map((s) => s.name).join(', ')}`).join('\n')}

## Articles

${posts.length ? posts.map((p) => `- [${p.data.title}](${abs(routes.post('en', slugOf(p.id)))}): ${p.data.description}`).join('\n') : '- None yet.'}

## Optional

- [Sitemap](${abs('/sitemap-index.xml')})
- [GitHub](${SITE.socials.github})
- [LinkedIn](${SITE.socials.linkedin})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
