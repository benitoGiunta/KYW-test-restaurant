import contenu from './contenu.json';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (chemin = '') => base + chemin;

export const site = {
  nom: 'THALES Namur',
  societe: 'SRL Davreux-Avocats-Associés',
  bce: '0527.964.169',
  rue: 'Rue du Lombard 67',
  ville: '5000 Namur',
  tel: '081\u00a022\u00a021\u00a081',
  telHref: 'tel:+3281222181',
  email: 'namur@thales.be',
  linkedin: 'https://www.linkedin.com/company/thales-attorneys',
  thales: 'https://www.thales.be',
};

export const nav = [
  { href: 'avocats-namur/', nom: 'Avocats' },
  { href: 'matieres/', nom: 'Matières' },
  { href: 'vision/', nom: 'Le cabinet' },
  { href: 'contact/', nom: 'Contact' },
];

export const { avocats, namur, cabinet } = contenu;
export const avocat = (slug: string) => avocats.find((a) => a.slug === slug)!;
