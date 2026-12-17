import type { Lang } from '@/i18n/ui';

/**
 * Stack et compétences. EXEMPLE : ajuster la liste à votre profil réel.
 * level : 3 = expert, 2 = confirmé, 1 = notions.
 */
export interface SkillGroup {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  skills: { name: string; level: 1 | 2 | 3 }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: { fr: 'Front-end', en: 'Front-end' },
    description: {
      fr: 'Interfaces rapides, accessibles et maintenables.',
      en: 'Fast, accessible and maintainable interfaces.',
    },
    skills: [
      { name: 'TypeScript', level: 3 },
      { name: 'React', level: 3 },
      { name: 'Astro', level: 2 },
      { name: 'Next.js', level: 2 },
      { name: 'CSS · Design tokens', level: 3 },
      { name: 'Motion', level: 2 },
    ],
  },
  {
    id: 'backend',
    title: { fr: 'Back-end', en: 'Back-end' },
    description: {
      fr: 'API robustes, données fiables, systèmes distribués.',
      en: 'Robust APIs, reliable data, distributed systems.',
    },
    skills: [
      { name: 'Node.js', level: 3 },
      { name: 'Java · Spring Boot', level: 3 },
      { name: 'PostgreSQL', level: 3 },
      { name: 'Kafka', level: 2 },
      { name: 'REST · GraphQL', level: 3 },
    ],
  },
  {
    id: 'cloud',
    title: { fr: 'Cloud et DevOps', en: 'Cloud & DevOps' },
    description: {
      fr: 'Livrer souvent, sans stress, avec de la visibilité.',
      en: 'Ship often, calmly, with full visibility.',
    },
    skills: [
      { name: 'Docker', level: 3 },
      { name: 'Kubernetes', level: 2 },
      { name: 'GitHub Actions', level: 3 },
      { name: 'GitLab CI', level: 3 },
      { name: 'Cloudflare', level: 2 },
    ],
  },
  {
    id: 'practices',
    title: { fr: 'Pratiques', en: 'Practices' },
    description: {
      fr: 'La qualité comme habitude, pas comme phase.',
      en: 'Quality as a habit, not a phase.',
    },
    skills: [
      { name: 'Architecture hexagonale', level: 3 },
      { name: 'Tests automatisés', level: 3 },
      { name: 'Interopérabilité HL7 · FHIR', level: 2 },
      { name: 'Accessibilité', level: 2 },
      { name: 'Mentorat', level: 3 },
    ],
  },
];

/** Bandeau défilant de l'accueil. */
export const marquee = [
  'TypeScript', 'React', 'Astro', 'Node.js', 'Java', 'Spring Boot', 'PostgreSQL',
  'Kafka', 'Docker', 'Kubernetes', 'FHIR', 'GitHub Actions', 'Cloudflare', 'Playwright',
];

/** EXEMPLE : chiffres clés de l'accueil. */
export const stats = { years: 10, projects: 30, domains: 4 };
