// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
export const legende = (src: string) => {
  // Légende courte (avant le « ; », le reste vit dans l'alt) ; l'état n'est ajouté que si le sujet ne le dit pas.
  const s = sujet(src)?.split(/\s*;/)[0].replace(/\ben construction\b/, 'en cours de construction') ?? null;
  if (!enCours(src)) return s;
  if (!s) return 'Chantier en cours';
  return /avant travaux|en cours|gros œuvre|coffrage/i.test(s) ? s : `${s} (chantier en cours)`;
};

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
