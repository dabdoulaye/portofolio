/**
 * Données globales du site. Une seule source de vérité :
 * SEO, JSON-LD, pied de page, llms.txt et contact lisent ce fichier.
 *
 * TODO(contenu) : remplacer les valeurs marquées EXEMPLE.
 */
export const SITE = {
  /** TODO(domaine) : URL finale après achat du domaine sur Cloudflare Registrar. */
  url: 'https://abdoulaye-diallo.dev',
  name: 'Abdoulaye Diallo',
  shortName: 'AD',
  jobTitle: {
    fr: 'Ingénieur logiciel senior · Freelance',
    en: 'Senior Software Engineer · Freelance',
  },
  /** EXEMPLE : adresse de contact publique dédiée au freelance. */
  email: 'contact@exemple.dev',
  location: { fr: 'France · Remote', en: 'France · Remote' },
  available: true,
  socials: {
    github: 'https://github.com/dabdoulaye',
    /** EXEMPLE : à remplacer par le vrai profil. */
    linkedin: 'https://www.linkedin.com/in/exemple',
  },
  cv: {
    fr: '/cv/cv-abdoulaye-diallo-fr.pdf',
    en: '/cv/cv-abdoulaye-diallo-en.pdf',
  },
} as const;
