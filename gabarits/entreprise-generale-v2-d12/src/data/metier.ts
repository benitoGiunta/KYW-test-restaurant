// Aides du métier « entreprise générale » : types, état et légende des photos, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Réalisation montrée à l'ouverture de l'accueil. */
export const CHANTIER_OUVERTURE = 'maison-brique-baie-cintree';
export const PHOTO_OUVERTURE = 'photos/neuf-01.webp';

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
export const etat = (src: string): string | null => {
  const a = site.actifs[src] as any;
  if (!a || a.phase !== 'en_cours') return null;
  if (/neuf-0[456]/.test(src)) return 'gros œuvre';
  return a.chantier === CHANTIER_OUVERTURE ? 'clos et couvert' : 'en cours';
};
export const legende = (src: string) => [sujet(src), etat(src)].filter(Boolean).join(', ') || null;

/** Largeur d'affichage maximale : `largeur_max` de la photo, 640 px pour les intérieurs. */
export const largeurMax = (src: string) => {
  const interieur = /\/(sanitaire|renovation|direct-2592)/.test(src);
  return Math.min((site.actifs[src] as any)?.largeur_max ?? 1200, interieur ? 640 : 1440);
};

/** Première photo terminée de la réalisation, sinon la première ; la photo d'ouverture pour sa propre maison. */
export const vignette = (r: Realisation) =>
  r.photos?.find((p) => p === PHOTO_OUVERTURE) ?? r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Coupe un intitulé en deux moitiés proches (les « deux bords » du titre). */
export const couper = (texte: string): [string, string] => {
  const mots = texte.split(' ');
  let meilleur: [string, string] = [texte, ''];
  let ecart = Infinity;
  for (let i = 1; i < mots.length; i++) {
    const g = mots.slice(0, i).join(' ');
    const d = mots.slice(i).join(' ');
    // une moitié ne finit jamais sur un mot-outil (« Maison en brique à » / « grande baie cintrée »)
    const outil = /^(à|a|de|du|des|en|et|la|le|les|sous|sur|au|aux|un|une|d['’]une?)$/i.test(mots[i - 1]) ? 1000 : 0;
    const score = Math.abs(g.length - d.length) + outil;
    if (score < ecart) { ecart = score; meilleur = [g, d]; }
  }
  return meilleur;
};

/** Capacité enregistrée à la BCE qui correspond à un service (null si aucune ne correspond). */
const CAPACITES: Record<string, string> = {
  'construction-neuve': 'gros œuvre', renovation: 'entreprise générale', extensions: 'entreprise générale',
  'toiture-facade': 'toiture, étanchéité', interieur: 'carrelage, marbre, pierre naturelle',
};
export const capaciteDe = (s: Service) => CAPACITES[s.id] ?? null;

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
